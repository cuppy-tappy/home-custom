import { Component, OnInit, HostListener } from '@angular/core'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'
import { ConnectionManagerService } from '../services/connectionManager.service'
import { ManagedHost, HostGroup, HostCredentials, JumpHostConfig, normalizeTags } from '../api'
import { resolveJumpStep } from '../jumpChain'

declare const __non_webpack_require__: NodeRequire

/** One jump host in the editor list (in connection order: the first row is reached first) */
export interface JumpHopRow {
    mode: 'existing' | 'manual'
    hostId: string | null
    name?: string
    host: string
    port: number
    username: string
    /** Authentication of a manually entered jump host (stored in the vault) */
    creds: HostCredentials
    showPassword?: boolean
}

@Component({
    selector: 'host-editor',
    template: require('./hostEditor.component.html'),
    styles: [require('./hostEditor.component.scss')],
})
export class HostEditorComponent implements OnInit {
    editMode = false
    host: Partial<ManagedHost> = {
        type: 'ssh',
        port: 22,
        groupId: null,
    }
    groups: HostGroup[] = []
    /** Hosts edited at once (bulk credential editing); length > 1 means bulk mode */
    bulkHosts: ManagedHost[] = []
    credentials: HostCredentials = { authType: 'none' }
    /** Jump hosts in connection order (first hop first) */
    jumpHops: JumpHopRow[] = []
    vaultEnabled = false
    showPassword = false
    showPassphrase = false
    /** Password Tabby itself has saved for this login (used when Auth type is None), see refreshTabbyPassword */
    tabbyPassword: 'host' | 'default' | null | undefined = undefined
    private tabbyPasswordTimer: any = null
    bulkUsernameMixed = false
    jumpHostCandidates: ManagedHost[] = []
    /** All hosts, to follow jump hosts that have their own jump host */
    private allHosts: ManagedHost[] = []
    /** Tags as typed in the editor; parsed into host.tags on save */
    tagsText = ''

    readonly connectionTypes = [
        { id: 'ssh', label: 'SSH', defaultPort: 22 },
        { id: 'telnet', label: 'Telnet', defaultPort: 23 },
        { id: 'serial', label: 'Serial', defaultPort: 9600 },
    ]

    availableTypes = this.connectionTypes

    constructor (
        public activeModal: NgbActiveModal,
        private manager: ConnectionManagerService,
    ) { }

    async ngOnInit (): Promise<void> {
        this.groups = this.manager.getGroups()
        this.tagsText = normalizeTags(this.host.tags).join(', ')
        this.allHosts = this.manager.getHosts()
        this.jumpHostCandidates = this.manager.getJumpHostCandidates(this.host.id)
        if (this.host.type === 'ssh' && !this.host.jumpHost) {
            this.host.jumpHost = { enabled: false, mode: 'existing', port: 22, authType: 'none' }
        }
        const installedTypes = this.manager.getAvailableProviders().map(p => p.id)
        this.availableTypes = this.connectionTypes.filter(t => installedTypes.includes(t.id))
        this.vaultEnabled = this.manager.isVaultEnabled()

        if (this.editMode && this.host.id) {
            const creds = await this.manager.getCredentials(this.host.id)
            if (creds) {
                this.credentials = creds
            }
        }
        this.jumpHops = this.hopsFromConfig(this.host.jumpHost, this.credentials.jumpHost)
        if (!this.jumpHops.length) this.jumpHops = [this.newHop()]
        this.refreshTabbyPassword()
    }

    /** user@host:port as Tabby keys saved passwords */
    get tabbyLoginLabel (): string {
        return `${this.host.username}@${this.host.host}:${this.host.port ?? 22}`
    }

    /** Looks up (again, after the address / port / user changed) whether Tabby has a saved password */
    refreshTabbyPassword (): void {
        clearTimeout(this.tabbyPasswordTimer)
        this.tabbyPasswordTimer = setTimeout(async () => {
            if (this.host.type !== 'ssh' || !this.vaultEnabled || this.bulkHosts.length > 1) {
                this.tabbyPassword = null
                return
            }
            try {
                this.tabbyPassword = await this.manager.getTabbyPasswordState({ host: this.host.host, port: this.host.port ?? 22, user: this.host.username })
            } catch {
                this.tabbyPassword = null
            }
        }, 300)
    }

    async forgetTabbyPassword (): Promise<void> {
        await this.manager.forgetTabbyPassword({ host: this.host.host, port: this.host.port ?? 22, user: this.host.username })
        this.refreshTabbyPassword()
    }

    // ─── Jump hosts ────────────────────────────────────────────────────────────

    private newHop (): JumpHopRow {
        return { mode: 'existing', hostId: null, host: '', port: 22, username: '', creds: { authType: 'none' } }
    }

    /** Saved config (nearest hop first, linked by `next`) → editor rows (first hop first) */
    private hopsFromConfig (config: JumpHostConfig | undefined, creds: HostCredentials | undefined): JumpHopRow[] {
        const rows: JumpHopRow[] = []
        let node = config
        let nodeCreds = creds
        for (let depth = 0; node && depth < 16; depth++) {
            const mode = node.mode ?? (node.hostId ? 'existing' : 'manual')
            rows.push({
                mode,
                hostId: node.hostId ?? null,
                name: node.name,
                host: node.host ?? '',
                port: node.port ?? 22,
                username: node.username ?? '',
                creds: mode === 'manual'
                    ? { authType: nodeCreds?.authType ?? node.authType ?? 'none', password: nodeCreds?.password, privateKey: nodeCreds?.privateKey, passphrase: nodeCreds?.passphrase }
                    : { authType: 'none' },
            })
            if (!node.next?.enabled) break
            node = node.next
            nodeCreds = nodeCreds?.jumpHost
        }
        return rows.reverse()
    }

    /** Editor rows → config saved on the host (nearest hop first, linked by `next`) */
    private buildJumpConfig (enabled = true): JumpHostConfig | undefined {
        let next: JumpHostConfig | undefined
        for (const row of this.jumpHops) {
            const node: JumpHostConfig = row.mode === 'existing'
                ? { enabled: true, mode: 'existing', hostId: row.hostId ?? undefined }
                : {
                    enabled: true,
                    mode: 'manual',
                    name: row.name,
                    host: row.host.trim(),
                    port: Number(row.port) || 22,
                    username: row.username.trim(),
                    authType: row.creds.authType ?? 'none',
                }
            if (next) node.next = next
            next = node
        }
        if (next) next.enabled = enabled
        return next
    }

    /** Credentials of the manual hops, nested the same way as the config */
    private buildJumpCredentials (): HostCredentials | undefined {
        let next: HostCredentials | undefined
        for (const row of this.jumpHops) {
            const node: HostCredentials = row.mode === 'manual'
                ? { authType: row.creds.authType ?? 'none', password: row.creds.password, privateKey: row.creds.privateKey, passphrase: row.creds.passphrase }
                : { authType: 'none' }
            if (next) node.jumpHost = next
            next = node
        }
        return next
    }

    addJumpHop (): void {
        this.jumpHops.push(this.newHop())
    }

    removeJumpHop (index: number): void {
        this.jumpHops.splice(index, 1)
        if (!this.jumpHops.length) {
            this.jumpHops.push(this.newHop())
            this.setJumpHostEnabled(false)
        }
    }

    moveJumpHop (index: number, delta: number): void {
        const to = index + delta
        if (to < 0 || to >= this.jumpHops.length) return
        const [row] = this.jumpHops.splice(index, 1)
        this.jumpHops.splice(to, 0, row)
    }

    onHopModeChange (row: JumpHopRow): void {
        if (row.mode === 'manual') {
            row.hostId = null
            row.port = row.port || 22
        }
    }

    onHopKeyFileChange (row: JumpHopRow, event: Event): void {
        const input = event.target as HTMLInputElement
        if (!input.files?.length) return
        const privateKeyPath = this.getSelectedFilePath(input.files[0])
        if (privateKeyPath) {
            row.creds.privateKey = privateKeyPath
            return
        }
        console.error('[ConnectionManager] Could not resolve jump private key file path')
        input.value = ''
    }

    hopCandidates (row: JumpHopRow): ManagedHost[] {
        return this.jumpHostCandidates
    }

    trackHop (index: number): number {
        return index
    }

    onTypeChange (): void {
        const t = this.availableTypes.find(t => t.id === this.host.type)
        if (t && !this.host.port) {
            this.host.port = t.defaultPort
        }
        if (this.host.type !== 'ssh') {
            this.credentials.authType = 'none'
            if (this.host.jumpHost) {
                this.host.jumpHost.enabled = false
            }
        }
    }

    get portLabel (): string {
        return this.host.type === 'serial' ? 'Baud rate' : 'Port'
    }

    get hostLabel (): string {
        return this.host.type === 'serial' ? 'Serial port (e.g. COM3)' : 'Hostname / IP'
    }

    get usernamePlaceholder (): string {
        if (this.bulkHosts.length > 1 && this.bulkUsernameMixed) return 'Multiple values'
        return this.editMode ? '' : 'root'
    }

    get isValid (): boolean {
        if (this.bulkHosts.length > 1) return !!(this.host.username && this.host.username.trim())
        if (!(this.host.name && this.host.type && this.host.host)) return false
        if (this.host.type !== 'ssh' || !this.host.jumpHost?.enabled) return true
        return this.jumpHops.length > 0 && this.jumpHops.every(row => row.mode === 'existing'
            ? !!row.hostId && row.hostId !== this.host.id
            : !!row.host.trim())
    }

    onPrivateKeyFileChange (event: Event): void {
        const input = event.target as HTMLInputElement
        if (!input.files?.length) return
        const file = input.files[0]
        const privateKeyPath = this.getSelectedFilePath(file)
        if (privateKeyPath) {
            this.credentials.privateKey = privateKeyPath
            return
        }
        console.error('[ConnectionManager] Could not resolve private key file path')
        input.value = ''
    }

    /** Absolute path of a picked file: File.path (older Electron) or webUtils (newer) */
    private getSelectedFilePath (file: File): string | undefined {
        const legacyPath = (file as any).path
        if (legacyPath) {
            return legacyPath
        }
        try {
            // __non_webpack_require__ is emitted as the runtime `require` (webpack must not bundle 'electron')
            const electronRequire = typeof __non_webpack_require__ === 'function' ? __non_webpack_require__ : (globalThis as any)?.window?.require
            return electronRequire?.('electron')?.webUtils.getPathForFile(file)
        } catch {
            return undefined
        }
    }

    setJumpHostEnabled (enabled: boolean): void {
        if (!this.host.jumpHost) {
            this.host.jumpHost = { enabled, mode: 'existing', port: 22, authType: 'none' }
        }
        this.host.jumpHost.enabled = enabled
        if (enabled && !this.jumpHops.length) this.jumpHops = [this.newHop()]
    }

    /**
     * Full connection path, first hop first — the same rules the plugin uses to connect
     * (resolveJumpStep): the rows of the list, and if the first row is a host from the
     * list, the jump hosts from that host's own settings before it; a host met twice ends the chain.
     */
    get jumpChain (): { hops: { label: string, inline: boolean, inherited: boolean }[], loop: string | null, inheritedFrom: string | null } {
        const hops: { label: string, inline: boolean, inherited: boolean }[] = []
        let inheritedFrom: string | null = null
        let loop: string | null = null
        const label = (user?: string, host?: string, port?: number) =>
            `${user || 'user'}@${host}${port && Number(port) !== 22 ? `:${port}` : ''}`
        const visited = new Set<string>(this.host.id ? [this.host.id] : [])
        // the same hop rules as when connecting (resolveJumpStep); hops are met target side first
        const walk = (owner: Pick<ManagedHost, 'id' | 'jumpHost'>, depth: number, inherited: string | null): void => {
            if (depth > 16) return
            const step = resolveJumpStep(owner, this.allHosts, visited)
            if (!step) return
            if (step.kind === 'unselected') {
                hops.unshift({ label: 'Select jump host', inline: false, inherited: !!inherited })
                return
            }
            if (step.kind === 'missing') {
                hops.unshift({ label: 'Jump host not found', inline: false, inherited: !!inherited })
                return
            }
            if (step.kind === 'loop') {
                loop = step.host.name
                return
            }
            const jh = step.existing
            if (jh) {
                hops.unshift({ label: label(jh.username, jh.host, jh.port), inline: false, inherited: !!inherited })
                if (!step.ownList && jh.jumpHost?.enabled) {
                    // continues with the jump host's own settings
                    inheritedFrom = inheritedFrom ?? jh.name
                    walk(step.node, depth + 1, jh.name)
                    return
                }
            } else {
                const n = step.node
                hops.unshift({ label: n.host ? label(n.username, n.host, n.port) : 'Jump host', inline: true, inherited: !!inherited })
            }
            walk(step.node, depth + 1, inherited)
        }
        walk({ id: this.host.id, jumpHost: this.buildJumpConfig() }, 0, null)
        return { hops, loop, inheritedFrom }
    }

    get targetHostLabel (): string {
        const port = this.host.port ?? 22
        return `${this.host.username || 'user'}@${this.host.host || 'target'}${Number(port) !== 22 ? `:${port}` : ''}`
    }

    /** Tags the host gets from its group (shown under the Tags field) */
    get groupTags (): string[] {
        const group = this.groups.find(g => g.id === this.host.groupId)
        return normalizeTags(group?.tags)
    }

    parseTags (value: string): void {
        this.host.tags = value.split(',').map(t => t.trim()).filter(t => t)
    }

    async save (): Promise<void> {
        if (!this.isValid) return

        if (this.bulkHosts.length <= 1) {
            this.parseTags(this.tagsText ?? '')
        }

        const jumpEnabled = this.host.type === 'ssh' && !!this.host.jumpHost?.enabled
        const jumpCredentials = this.buildJumpCredentials()
        if (this.bulkHosts.length <= 1 && this.host.type === 'ssh' && this.host.jumpHost) {
            this.host.jumpHost = this.buildJumpConfig(jumpEnabled) ?? { ...this.host.jumpHost, enabled: false }
        }

        // jump host credentials are kept even while the jump host is switched off
        const credentialsToSave: HostCredentials = { ...this.credentials, jumpHost: this.host.type === 'ssh' ? jumpCredentials : undefined }
        const hasJumpCredentials = this.host.type === 'ssh' && this.jumpHops.some(row => row.mode === 'manual' && (row.creds.authType ?? 'none') !== 'none')
        const hasCredentials = this.vaultEnabled && (this.credentials.authType !== 'none' || hasJumpCredentials)

        if (this.bulkHosts.length > 1) {
            for (const host of this.bulkHosts) {
                // keep each host's own jump host credentials, only the host login is replaced
                const own = this.vaultEnabled ? await this.manager.getCredentials(host.id) : null
                const merged: HostCredentials = { ...this.credentials, jumpHost: own?.jumpHost }
                const keep = this.vaultEnabled && (merged.authType !== 'none' || (merged.jumpHost?.authType ?? 'none') !== 'none' || !!merged.jumpHost?.jumpHost)
                this.manager.updateHost(host.id, { username: this.host.username, hasCredentials: keep })
                if (this.vaultEnabled) {
                    if (keep) await this.manager.saveCredentials(host.id, merged)
                    else await this.manager.deleteCredentials(host.id)
                }
            }
            this.activeModal.close()
            return
        }

        if (this.editMode && this.host.id) {
            this.manager.updateHost(this.host.id, { ...this.host as ManagedHost, hasCredentials })
            if (this.vaultEnabled) {
                if (hasCredentials) await this.manager.saveCredentials(this.host.id, credentialsToSave)
                else await this.manager.deleteCredentials(this.host.id)
            }
        } else {
            const newHost = this.manager.addHost({ ...this.host as Omit<ManagedHost, 'id'>, hasCredentials })
            if (this.vaultEnabled) {
                if (hasCredentials) await this.manager.saveCredentials(newHost.id, credentialsToSave)
                else await this.manager.deleteCredentials(newHost.id)
            }
        }
        this.activeModal.close()
    }

    cancel (): void {
        this.activeModal.dismiss()
    }

    @HostListener('keydown.escape')
    onEscape (): void {
        this.cancel()
    }
}
