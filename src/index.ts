import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'
import TabbyCoreModule, { ConfigProvider, ToolbarButtonProvider, HotkeyProvider, AppService, HotkeysService, ConfigService } from 'tabby-core'
import { first } from 'rxjs'
import { ConnectionManagerService } from './services/connectionManager.service'

import { ConnectionPanelComponent } from './components/connectionPanel.component'
import { HostEditorComponent } from './components/hostEditor.component'
import { GroupEditorComponent } from './components/groupEditor.component'
import { MultiExecTabComponent } from './components/multiExecTab.component'

import { ConnectionManagerConfigProvider } from './config'
import { ConnectionManagerToolbarButtonProvider } from './toolbar'
import { ConnectionManagerHotkeyProvider } from './hotkey'

// Split-token без единой восстановимой вкладки (остаток Home-вкладки из прошлых сессий)
function isEmptySplitToken (token: any): boolean {
    if (!token) {
        return true
    }
    if (token.type !== 'app:split-tab') {
        return false
    }
    return !Array.isArray(token.children) || token.children.every(isEmptySplitToken)
}

// Удаляет "битые" пустые split-вкладки из recovery до того, как Tabby их восстановит
function dropEmptyRecoveredTabs (): void {
    try {
        const raw = window.localStorage.tabsRecovery
        if (!raw) {
            return
        }
        const tokens = JSON.parse(raw)
        if (!Array.isArray(tokens)) {
            return
        }
        const cleaned = tokens.filter(t => !isEmptySplitToken(t))
        if (cleaned.length !== tokens.length) {
            window.localStorage.tabsRecovery = JSON.stringify(cleaned)
        }
    } catch { }
}

interface RecoveredSecret {
    options: { host?: string, port?: number, user?: string }
    password?: string
    privateKey?: string
    passphrase?: string
}

const SECRET_OPTION_KEYS = ['password', 'passphrase']

/** Calls fn for every plugin-made profile inside a tab recovery token (split tabs included) */
function forEachPluginProfile (node: any, fn: (profile: any) => void, depth = 0): void {
    if (!node || typeof node !== 'object' || depth > 32) {
        return
    }
    if (Array.isArray(node)) {
        node.forEach(n => forEachPluginProfile(n, fn, depth + 1))
        return
    }
    const profile = node.profile
    if (typeof profile?.id === 'string' && profile.id.startsWith('connection-manager:') && profile.options && typeof profile.options === 'object') {
        fn(profile)
    }
    for (const key of Object.keys(node)) {
        if (key !== 'profile') {
            forEachPluginProfile(node[key], fn, depth + 1)
        }
    }
}

/**
 * Older versions put the Vault password / key passphrase into the profile of the tabs they
 * opened, and Tabby saves those profiles for "restore tabs" in plain localStorage. Collect them
 * (only from tabs opened by this plugin); they are moved to Tabby's SSH password storage in the
 * Vault first and removed afterwards (scrubSecrets), so restored tabs still log in without asking.
 */
function collectSecretsFromRecoveredTabs (): RecoveredSecret[] {
    const found: RecoveredSecret[] = []
    try {
        const raw = window.localStorage.tabsRecovery
        if (!raw) {
            return found
        }
        forEachPluginProfile(JSON.parse(raw), profile => {
            const options = profile.options
            if (options.password == null && options.passphrase == null) {
                return
            }
            found.push({
                options: { host: options.host, port: options.port, user: options.user },
                password: typeof options.password === 'string' ? options.password : undefined,
                privateKey: Array.isArray(options.privateKeys) ? options.privateKeys[0] : undefined,
                passphrase: typeof options.passphrase === 'string' ? options.passphrase : undefined,
            })
        })
    } catch { }
    return found
}

/** Removes passwords / passphrases from saved tab recovery data and from open plugin tabs */
function scrubSecrets (app: AppService): void {
    const strip = (profile: any) => {
        for (const key of SECRET_OPTION_KEYS) {
            delete profile.options[key]
        }
    }
    try {
        const raw = window.localStorage.tabsRecovery
        if (raw) {
            const tokens = JSON.parse(raw)
            forEachPluginProfile(tokens, strip)
            window.localStorage.tabsRecovery = JSON.stringify(tokens)
        }
    } catch { }
    // tabs already restored from the old data keep the secret in memory, and Tabby would save it again
    const tabs: any[] = []
    const collect = (tab: any) => {
        tabs.push(tab)
        if (typeof tab?.getAllTabs === 'function') tab.getAllTabs().forEach(collect)
    }
    app.tabs.forEach(collect)
    for (const tab of tabs) {
        const profile = tab?.profile
        if (typeof profile?.id === 'string' && profile.id.startsWith('connection-manager:') && profile.options) {
            strip(profile)
        }
    }
}

/** @hidden */
@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        TabbyCoreModule,
    ],
    providers: [
        { provide: ConfigProvider, useClass: ConnectionManagerConfigProvider, multi: true },
        { provide: ToolbarButtonProvider, useClass: ConnectionManagerToolbarButtonProvider, multi: true },
        { provide: HotkeyProvider, useClass: ConnectionManagerHotkeyProvider, multi: true },
    ],
    declarations: [
        ConnectionPanelComponent,
        HostEditorComponent,
        GroupEditorComponent,
        MultiExecTabComponent,
    ],
    entryComponents: [
        ConnectionPanelComponent,
        HostEditorComponent,
        GroupEditorComponent,
        MultiExecTabComponent,
    ],
})
export default class ConnectionManagerModule {
    constructor (app: AppService, hotkeys: HotkeysService, config: ConfigService, manager: ConnectionManagerService) {
        dropEmptyRecoveredTabs()
        const recoveredSecrets = collectSecretsFromRecoveredTabs()
        // Jump host profiles live in memory only: drop the ones older versions saved to config.yaml
        // and register them again for tabs restored from the previous session
        let jumpProfilesInitialized = false
        config.ready$.subscribe(ready => {
            if (!ready || jumpProfilesInitialized) return
            jumpProfilesInitialized = true
            manager.initJumpProfiles().catch(e => console.error('[ConnectionManager] Jump profile cleanup failed', e))
            if (recoveredSecrets.length) {
                (async () => {
                    for (const secret of recoveredSecrets) {
                        await manager.storeSshSecrets(secret.options, secret).catch(() => null)
                    }
                    scrubSecrets(app)
                })()
            }
        })
        app.ready$.subscribe(() => {
            if (!app.tabs.some(t => t instanceof ConnectionPanelComponent)) {
                app.openNewTabRaw({ type: ConnectionPanelComponent, inputs: {} })
            }
        })

        hotkeys.hotkey$.subscribe(hotkey => {
            if (hotkey === 'connection-manager-open') {
                const existing = app.tabs.find(t => t instanceof ConnectionPanelComponent)
                if (existing) {
                    app.selectTab(existing)
                } else {
                    app.openNewTabRaw({ type: ConnectionPanelComponent, inputs: {} })
                }
            }
        })
    }
}

export * from './api'
export { ConnectionManagerService } from './services/connectionManager.service'
