import { Injectable, Inject, Injector } from '@angular/core'
import { ConfigService, ProfilesService, ProfileProvider, Profile, PartialProfile, VaultService, AppService, TabsService, SplitTabComponent, BaseTabComponent } from 'tabby-core'
import { v4 as uuidv4 } from 'uuid'
import { HostGroup, ManagedHost, HostCredentials } from '../api'
import { describeJumpHops, resolveJumpStep } from '../jumpChain'
import { planImport } from '../importMerge'
import { moveNextTo } from '../reorder'
import { cmGroupColorHex } from '../groupColors'
import { mergeSshSecrets, passwordsSavedInTabby, sshPasswordKey, SSH_PASSWORD_SECRET, SSH_PASSPHRASE_SECRET, tabbyPasswordState, WantedSshSecret, withoutSshPassword } from '../sshSecrets'

declare const __non_webpack_require__: NodeRequire

const VAULT_TYPE = 'connection-manager:credentials'
const JUMP_PROFILE_PREFIX = 'connection-manager:jump:'
const JUMP_PROFILE_GROUP = 'Tabby Home · jump hosts'
/** A host or jump host that does not answer fails with an error instead of an empty tab */
const CONNECT_TIMEOUT_MS = 20000

/** SSH login secrets of one hop, collected while a profile is built and written to the Vault at once */
interface SshSecretSource {
    options: Record<string, any>
    creds: { password?: string, privateKey?: string, passphrase?: string }
    /** the credentials come from the host's own settings (not from another host of the list) */
    own: boolean
    /** the plugin's credentials object these came from (from the credentials cache), to sync a changed password back */
    ref?: HostCredentials
}

@Injectable({ providedIn: 'root' })
export class ConnectionManagerService {

    readonly connectedTabs = new Map<string, BaseTabComponent>()
    private credentialsCache = new Map<string, HostCredentials>()
    private cacheReady = false
    /** ids of the jump profiles this plugin keeps in memory only (never written to config.yaml) */
    private readonly runtimeJumpProfileIds = new Set<string>()
    /**
     * Vault writes of this plugin, one after another. Every Vault write is "decrypt all → change →
     * encrypt all", so two writes at once lose one of the changes.
     */
    private vaultQueue: Promise<unknown> = Promise.resolve()
    /** logins of the chain of each profile built for a tab (see watchTab) */
    private readonly profileSecrets = new WeakMap<object, SshSecretSource[]>()

    constructor (
        private config: ConfigService,
        private profilesService: ProfilesService,
        private vault: VaultService,
        private app: AppService,
        private tabsService: TabsService,
        @Inject(ProfileProvider) private profileProviders: ProfileProvider<Profile>[],
        private injector: Injector,
    ) {
        this.guardConfigSerialization()
    }

    /**
     * Tabby may replace config.store.profiles with a new array (e.g. after deleting a profile in
     * Settings). Re-apply the filter right before the config is written or read as text
     * (config.yaml, the "Config file" editor, config sync), so in-memory jump profiles never leak.
     */
    private guardConfigSerialization (): void {
        const config = this.config as any
        if (config.__cmJumpGuard) return
        const protect = () => {
            try {
                this.protectProfilesFromSaving(this.config.store?.profiles)
            } catch { /* config not loaded yet */ }
        }
        for (const method of ['save', 'readRaw']) {
            const original = config[method]
            if (typeof original !== 'function') continue
            config[method] = function (...args: any[]) {
                protect()
                return original.apply(this, args)
            }
        }
        Object.defineProperty(config, '__cmJumpGuard', { value: true })
    }

    // ─── Groups ────────────────────────────────────────────────────────────────

    getGroups (): HostGroup[] {
        return this.config.store.connectionManager?.groups ?? []
    }

    addGroup (name: string, color?: string, parentId?: string | null): HostGroup {
        const group: HostGroup = {
            id: uuidv4(),
            name,
            color,
            expanded: true,
            parentId: parentId ?? null,
        }
        this.config.store.connectionManager.groups.push(group)
        this.config.save()
        return group
    }

    updateGroup (id: string, changes: Partial<HostGroup>): void {
        const groups: HostGroup[] = this.config.store.connectionManager.groups
        const idx = groups.findIndex(g => g.id === id)
        if (idx !== -1) {
            groups[idx] = { ...groups[idx], ...changes }
            this.config.save()
        }
    }

    deleteGroup (id: string): void {
        const hosts: ManagedHost[] = this.normalizeHosts(true)
        hosts.forEach(h => {
            if (h.groupId === id) {
                h.groupId = null
            }
        })
        this.config.store.connectionManager.hosts = hosts
        this.config.store.connectionManager.groups =
            this.config.store.connectionManager.groups.filter((g: HostGroup) => g.id !== id)
        this.config.save()
    }

    /** Puts group `draggedId` next to `targetId` (see moveNextTo) and saves the new order */
    reorderGroup (draggedId: string, targetId: string): void {
        const groups: HostGroup[] = this.config.store.connectionManager.groups
        const moved = moveNextTo(groups, draggedId, targetId)
        if (moved === groups) return
        this.config.store.connectionManager.groups = moved
        this.config.save()
    }

    toggleGroupExpanded (id: string): void {
        const groups: HostGroup[] = this.config.store.connectionManager.groups
        const group = groups.find(g => g.id === id)
        if (group) {
            group.expanded = !group.expanded
            this.config.save()
        }
    }

    // ─── Hosts ─────────────────────────────────────────────────────────────────

    private normalizeHosts (save = false): ManagedHost[] {
        const cm = this.config.store.connectionManager ?? (this.config.store.connectionManager = { groups: [], hosts: [] })
        const hosts: ManagedHost[] = Array.isArray(cm.hosts) ? cm.hosts : []
        const cleaned: ManagedHost[] = []
        const seen = new Set<string>()
        for (const host of hosts) {
            if (!host || !host.id || host.deleted || host._deleted) continue
            if (seen.has(host.id)) continue
            seen.add(host.id)
            cleaned.push(host)
        }
        if (cleaned.length !== hosts.length || !Array.isArray(this.config.store.connectionManager?.hosts)) {
            this.config.store.connectionManager.hosts = cleaned
            if (save) this.config.save()
        }
        return cleaned
    }

    getHosts (): ManagedHost[] {
        return this.normalizeHosts(true)
    }

    addHost (host: Omit<ManagedHost, 'id'>): ManagedHost {
        this.normalizeHosts(true)
        const newHost: ManagedHost = { ...host, id: uuidv4() }
        this.config.store.connectionManager.hosts.push(newHost)
        this.config.save()
        return newHost
    }

    updateHost (id: string, changes: Partial<ManagedHost>): void {
        const hosts: ManagedHost[] = this.normalizeHosts(true)
        const idx = hosts.findIndex(h => h.id === id)
        if (idx !== -1) {
            hosts[idx] = { ...hosts[idx], ...changes }
            this.config.store.connectionManager.hosts = hosts
            this.config.save()
        }
    }

    async deleteHost (id: string): Promise<void> {
        const hosts = this.normalizeHosts(false)
        this.config.store.connectionManager.hosts = hosts.filter((h: ManagedHost) => h.id !== id)
        this.connectedTabs.delete(id)
        this.credentialsCache.delete(id)
        this.config.save()
        await this.deleteCredentials(id)
    }

    duplicateHost (id: string): ManagedHost | null {
        const hosts: ManagedHost[] = this.normalizeHosts(true)
        const original = hosts.find(h => h.id === id)
        if (!original) return null
        const copy: ManagedHost = {
            ...original,
            id: uuidv4(),
            name: `${original.name} (copy)`,
            lastConnected: undefined,
            hasCredentials: false,
        }
        this.config.store.connectionManager.hosts.push(copy)
        this.config.save()
        return copy
    }

    reorderHost (draggedId: string, targetId: string): void {
        const hosts: ManagedHost[] = this.normalizeHosts(true)
        const draggedIdx = hosts.findIndex(h => h.id === draggedId)
        const targetIdx = hosts.findIndex(h => h.id === targetId)
        if (draggedIdx === -1 || targetIdx === -1 || draggedIdx === targetIdx) return
        const [dragged] = hosts.splice(draggedIdx, 1)
        const newIdx = hosts.findIndex(h => h.id === targetId)
        hosts.splice(newIdx, 0, dragged)
        this.config.store.connectionManager.hosts = hosts
        this.config.save()
    }

    // ─── Import / Export ───────────────────────────────────────────────────────

    exportData (): string {
        return JSON.stringify({
            version: 1,
            exportedAt: new Date().toISOString(),
            groups: this.getGroups(),
            hosts: this.getHosts(),
        }, null, 2)
    }

    importData (json: string): { groupsAdded: number, hostsAdded: number, groupsSkipped: number, hostsSkipped: number } {
        // planImport throws on a broken file before anything is changed
        const plan = planImport(json, this.getGroups(), this.normalizeHosts(true), () => uuidv4())
        this.config.store.connectionManager.groups.push(...plan.groups)
        this.config.store.connectionManager.hosts.push(...plan.hosts)
        this.config.save()
        return { groupsAdded: plan.groupsAdded, hostsAdded: plan.hostsAdded, groupsSkipped: plan.groupsSkipped, hostsSkipped: plan.hostsSkipped }
    }

    // ─── Connection status ─────────────────────────────────────────────────────

    async checkHostStatus (host: ManagedHost): Promise<'online' | 'offline' | 'unknown'> {
        if (!host.host || host.type === 'serial') return 'unknown'
        try {
            // eslint-disable-next-line @typescript-eslint/no-require-imports
            const net = require('net')
            const port = host.port ?? (host.type === 'ssh' ? 22 : 23)
            return await new Promise<'online' | 'offline'>(resolve => {
                const socket = new net.Socket()
                const timer = setTimeout(() => { socket.destroy(); resolve('offline') }, 3000)
                socket.on('connect', () => { clearTimeout(timer); socket.destroy(); resolve('online') })
                socket.on('error', () => { clearTimeout(timer); socket.destroy(); resolve('offline') })
                socket.connect(port, host.host)
            })
        } catch {
            return 'unknown'
        }
    }

    // ─── Credentials (Vault) ───────────────────────────────────────────────────

    isVaultEnabled (): boolean {
        return this.vault.isEnabled()
    }

    private async ensureCache (): Promise<void> {
        if (this.cacheReady) return
        if (!this.vault.isEnabled()) return
        const vault = await this.vault.load()
        if (!vault) return
        for (const secret of vault.secrets.filter(s => s.type === VAULT_TYPE)) {
            try {
                this.credentialsCache.set(secret.key['hostId'], JSON.parse(secret.value))
            } catch { /* skip invalid */ }
        }
        this.cacheReady = true
    }

    async saveCredentials (hostId: string, creds: HostCredentials): Promise<void> {
        if (!this.vault.isEnabled()) return
        await this.ensureCache()
        await this.withVaultLock(() => this.vault.addSecret({
            type: VAULT_TYPE,
            key: { hostId },
            value: JSON.stringify(creds),
        }))
        this.credentialsCache.set(hostId, creds)
        // saved in the editor: this host's own password / passphrase replace the ones in Tabby's SSH storage
        const host = this.getHosts().find(h => h.id === hostId)
        if (host?.type === 'ssh') {
            try {
                const secrets: SshSecretSource[] = []
                await this.buildProfileOptions(host, creds, new Set<string>([host.id]), true, creds, secrets)
                await this.writeSshSecrets(secrets, true)
            } catch (e) {
                console.error('[ConnectionManager] Could not update SSH credentials in the vault', e)
            }
        }
    }

    /** Runs a Vault write after the previous ones of this plugin */
    private withVaultLock<T> (fn: () => Promise<T>): Promise<T> {
        const run = this.vaultQueue.then(fn, fn)
        this.vaultQueue = run.catch(() => null)
        return run
    }

    async getCredentials (hostId: string): Promise<HostCredentials | null> {
        if (!this.vault.isEnabled()) return null
        await this.ensureCache()
        return this.credentialsCache.get(hostId) ?? null
    }

    async deleteCredentials (hostId: string): Promise<void> {
        if (!this.vault.isEnabled()) return
        await this.withVaultLock(() => this.vault.removeSecret(VAULT_TYPE, { hostId }))
        this.credentialsCache.delete(hostId)
    }

    // ─── Connect ───────────────────────────────────────────────────────────────

    async connect (host: ManagedHost): Promise<BaseTabComponent | null> {
        const profile = await this.buildProfile(host)
        if (!profile) return null
        const params = await this.profilesService.newTabParametersForProfile(profile)
        if (!params) return null
        const tab = this.tabsService.create(params)
        this.watchTab(host, tab, profile)
        this.app.addTabRaw(tab)
        this.app.selectTab(tab)
        this.updateHost(host.id, { lastConnected: Date.now() })
        this.trackTab(host.id, tab)
        return tab
    }

    async connectAllSplit (hosts: ManagedHost[]): Promise<SplitTabComponent | null> {
        if (hosts.length === 0) return null
        if (hosts.length === 1) {
            await this.connect(hosts[0])
            return null
        }

        const splitTab = this.tabsService.create({ type: SplitTabComponent }) as SplitTabComponent
        this.app.addTabRaw(splitTab)
        this.app.selectTab(splitTab)

        let prevTab: BaseTabComponent | null = null
        for (const host of hosts) {
            const profile = await this.buildProfile(host)
            if (!profile) continue
            const params = await this.profilesService.newTabParametersForProfile(profile)
            if (!params) continue
            const tab = this.tabsService.create(params)
            this.watchTab(host, tab, profile)
            this.updateHost(host.id, { lastConnected: Date.now() })
            await splitTab.addTab(tab, prevTab, 'r')
            this.trackTab(host.id, tab)
            prevTab = tab
        }

        return splitTab
    }

    sendMultiExec (command: string, hostIds: string[]): void {
        const line = command.endsWith('\n') ? command : command + '\r'
        for (const id of hostIds) {
            const tab = this.connectedTabs.get(id)
            if (!tab) continue
            const session = (tab as any).session
            if (!session?.open) continue
            ;(tab as any).sendInput(line)
        }
    }

    sendRaw (data: string, hostIds: string[]): void {
        for (const id of hostIds) {
            const tab = this.connectedTabs.get(id)
            if (!tab) continue
            const session = (tab as any).session
            if (!session?.open) continue
            ;(tab as any).sendInput(data)
        }
    }

    async createTerminalTab (host: ManagedHost): Promise<BaseTabComponent | null> {
        const profile = await this.buildProfile(host)
        if (!profile) return null
        const params = await this.profilesService.newTabParametersForProfile(profile)
        if (!params) return null
        const tab = this.tabsService.create(params)
        this.watchTab(host, tab, profile)
        this.updateHost(host.id, { lastConnected: Date.now() })
        this.trackTab(host.id, tab)
        return tab
    }

    private trackTab (hostId: string, tab: BaseTabComponent): void {
        this.connectedTabs.set(hostId, tab)
        tab.destroyed$.subscribe(() => {
            if (this.connectedTabs.get(hostId) === tab) {
                this.connectedTabs.delete(hostId)
            }
        })
    }

    private async buildProfile (host: ManagedHost): Promise<PartialProfile<Profile> | null> {
        if (host.profileId) {
            const profiles = await this.profilesService.getProfiles()
            const found = profiles.find(p => p.id === host.profileId)
            if (found) return found as PartialProfile<Profile>
        }

        const provider = this.profileProviders.find(p => p.id === host.type)
        if (!provider) {
            console.error(`[ConnectionManager] No provider for type: ${host.type}`)
            return null
        }

        const credentials = await this.getCredentials(host.id)
        // the logins of the whole chain go to Tabby's SSH storage in one Vault write, before the tab starts
        const secrets: SshSecretSource[] = []
        const options = await this.buildProfileOptions(host, credentials, undefined, true, credentials, secrets)
        await this.writeSshSecrets(secrets, false)
        if (host.type === 'ssh') {
            // Every tab gets its own SSH connection (like MobaXterm / `ssh`): with Tabby's shared one a
            // second tab to the same host waited on a stalled connection with an empty window
            options.reuseSession = false
            options.readyTimeout = CONNECT_TIMEOUT_MS
        }
        const profile: PartialProfile<Profile> = {
            id: `connection-manager:temp:${host.id}`,
            type: host.type,
            name: host.name,
            group: '',
            options,
        }
        // the tab gets the color of the host's group: Tabby draws it as a bar under the tab title,
        // on inactive tabs too, so it is easy to see which group each open tab belongs to
        const groupColor = cmGroupColorHex(this.getGroups().find(g => g.id === host.groupId)?.color)
        if (groupColor) profile.color = groupColor
        this.profileSecrets.set(profile, secrets)
        return profile
    }

    /**
     * For a tab of a plugin host: shows the jump host path while connecting (Tabby itself only prints
     * "Connecting to …" for each hop), and after a successful login takes over passwords the user typed
     * and saved in Tabby's own prompt, so the plugin and Tabby keep the same password.
     */
    private watchTab (host: ManagedHost, tab: BaseTabComponent, profile: PartialProfile<Profile>): void {
        const t = tab as any
        if (!String(profile.id ?? '').startsWith('connection-manager:temp:')) return
        try {
            const hops = host.type === 'ssh' ? describeJumpHops(host, this.getHosts()) : []
            if (hops.length && t.frontendReady$ && typeof t.write === 'function') {
                const target = `${host.username ? `${host.username}@` : ''}${host.host}${host.port && Number(host.port) !== 22 ? `:${host.port}` : ''}`
                const line = `\r\n\x1b[30m\x1b[47m Tabby Home \x1b[0m Jump path: You → ${[...hops, target].join(' → ')}\r\n`
                const sub = t.frontendReady$.subscribe(() => {
                    sub?.unsubscribe()
                    t.write(line).catch(() => null)
                })
            }
            const passwords = (this.profileSecrets.get(profile) ?? []).filter(s => s.ref?.authType === 'password' && s.options.user)
            if (passwords.length && t.sessionChanged$) {
                const sub = t.sessionChanged$.subscribe((session: unknown) => {
                    if (!session) return
                    sub?.unsubscribe()
                    // Tabby saves a password typed in its prompt right after the login, without waiting for the write
                    setTimeout(() => {
                        this.syncPasswordsFromTabby(passwords).catch(e => console.error('[ConnectionManager] Could not sync passwords', e))
                    }, 3000)
                })
                tab.destroyed$.subscribe(() => sub?.unsubscribe())
            }
        } catch (e) {
            console.error('[ConnectionManager] watchTab', e)
        }
    }

    /** After a login: a password saved in Tabby's SSH storage that differs from the plugin's one replaces it */
    private async syncPasswordsFromTabby (sources: SshSecretSource[]): Promise<void> {
        if (!this.vault.isEnabled()) return
        const vault = await this.vault.load()
        if (!vault) return
        const updates = passwordsSavedInTabby(vault.secrets, sources.map(s => ({ key: sshPasswordKey(s.options), password: s.ref?.password })))
        const owners = new Set<string>()
        updates.forEach((password, i) => {
            const ref = sources[i].ref
            if (password == null || !ref) return
            const owner = this.findCredentialsOwner(ref)
            if (!owner) return
            ref.password = password
            owners.add(owner)
        })
        for (const hostId of owners) {
            const creds = this.credentialsCache.get(hostId)
            if (!creds) continue
            await this.withVaultLock(() => this.vault.addSecret({ type: VAULT_TYPE, key: { hostId }, value: JSON.stringify(creds) }))
            console.info(`[ConnectionManager] Password of ${hostId} updated from Tabby's SSH storage`)
        }
    }

    /** Id of the host whose saved credentials contain this object (the host itself or one of its manual hops) */
    private findCredentialsOwner (ref: HostCredentials): string | null {
        for (const [hostId, root] of this.credentialsCache) {
            for (let c: HostCredentials | undefined = root; c; c = c.jumpHost) {
                if (c === ref) return hostId
            }
        }
        return null
    }

    getAvailableProviders (): ProfileProvider<Profile>[] {
        return this.profileProviders
    }

    /**
     * The password and the key passphrase are NOT put into the profile: Tabby keeps the profile of
     * an open tab for "restore tabs on start" in plain localStorage on disk. They go to Tabby's own
     * SSH password storage in the Vault instead (see storeSshSecrets), where Tabby's SSH session
     * looks them up by host/port/user and by key hash — also for restored and duplicated tabs.
     */
    private applySshCredentials (options: Record<string, any>, creds: HostCredentials | null): void {
        if (!creds) return
        if (creds.authType === 'password') {
            options.auth = 'password'
        } else if (creds.authType === 'privateKey' && creds.privateKey) {
            const privateKeyPath = creds.privateKey
            if (typeof privateKeyPath === 'string' && privateKeyPath.includes('PRIVATE KEY-----')) {
                console.error('[ConnectionManager] Private key file path is required for SSH key authentication')
                return
            }
            options.auth = 'publicKey'
            options.privateKeys = [privateKeyPath]
        } else if (creds.authType === 'agent') {
            options.auth = 'agent'
        } else if ((creds.authType ?? 'none') === 'none') {
            options.auth = null
        }
    }

    /** Tabby's SSH password storage (tabby-ssh); null when the SSH plugin is not available */
    private getPasswordStorage (): any | null {
        try {
            const ssh = __non_webpack_require__('tabby-ssh')
            return ssh?.PasswordStorageService ? this.injector.get(ssh.PasswordStorageService) : null
        } catch {
            return null
        }
    }

    /**
     * Whether Tabby's own SSH password storage (Vault) has a password for this login — Tabby uses it
     * when the plugin has no password for the host. 'default' — a password saved for this user with no host.
     */
    async getTabbyPasswordState (login: { host?: string, port?: number, user?: string }): Promise<'host' | 'default' | null> {
        if (!login.host || !login.user || !this.vault.isEnabled() || !this.getPasswordStorage()) return null
        const vault = await this.vault.load()
        return vault ? tabbyPasswordState(vault.secrets, sshPasswordKey(login)) : null
    }

    /** Removes the password saved in Tabby's SSH storage for exactly this login */
    async forgetTabbyPassword (login: { host?: string, port?: number, user?: string }): Promise<void> {
        if (!login.host || !login.user || !this.vault.isEnabled()) return
        await this.withVaultLock(async () => {
            const vault = await this.vault.load()
            if (!vault) return
            const left = withoutSshPassword(vault.secrets, sshPasswordKey(login))
            if (left.length === vault.secrets.length) return
            vault.secrets = left as typeof vault.secrets
            await this.vault.save(vault)
        })
    }

    /** Puts a host's password / key passphrase into Tabby's SSH password storage (Vault) */
    async storeSshSecrets (options: Record<string, any>, creds: { password?: string, privateKey?: string, passphrase?: string } | null): Promise<void> {
        if (!creds) return
        await this.writeSshSecrets([{ options, creds, own: true }], true)
    }

    /**
     * Writes the logins of a connection chain into Tabby's SSH password storage (where Tabby's SSH
     * session looks them up by user/host/port and by key hash) in ONE Vault write, after the previous
     * Vault writes of this plugin. tabby-ssh's own savePassword does not wait for its write, so
     * calling it for every hop made the writes overlap and lose each other's secrets.
     * A value already in Tabby's storage (e.g. typed and saved in Tabby's password prompt) is kept,
     * unless `overwriteOwn` is set — the host has just been saved in the editor.
     */
    private async writeSshSecrets (sources: SshSecretSource[], overwriteOwn: boolean): Promise<void> {
        if (!sources.length || !this.vault.isEnabled() || !this.getPasswordStorage()) return
        try {
            const wanted: WantedSshSecret[] = []
            for (const { options, creds, own } of sources) {
                if (creds.password && options.user) {
                    wanted.push({ type: SSH_PASSWORD_SECRET, key: sshPasswordKey(options), value: creds.password, own })
                }
                if (creds.passphrase && creds.privateKey) {
                    try {
                        // the same id Tabby uses: sha512 of the key file contents
                        const contents = (await __non_webpack_require__('fs').promises.readFile(creds.privateKey)).toString()
                        const hash = __non_webpack_require__('crypto').createHash('sha512').update(contents).digest('hex')
                        wanted.push({ type: SSH_PASSPHRASE_SECRET, key: { hash }, value: creds.passphrase, own })
                    } catch (e) {
                        console.error('[ConnectionManager] Could not read the private key file', e)
                    }
                }
            }
            if (!wanted.length) return
            await this.withVaultLock(async () => {
                const vault = await this.vault.load()
                if (!vault) return
                if (mergeSshSecrets(vault.secrets, wanted, overwriteOwn)) {
                    await this.vault.save(vault)
                }
            })
        } catch (e) {
            console.error('[ConnectionManager] Could not store SSH credentials in the vault', e)
        }
    }

    getJumpHostCandidates (currentHostId?: string): ManagedHost[] {
        return this.getHosts().filter(h => h.type === 'ssh' && h.id !== currentHostId)
    }

    /**
     * Tabby's SSH session finds a jump host by profile id in ProfilesService.getProfiles(),
     * so jump profiles have to be in config.store.profiles while Tabby runs. They are
     * kept in memory only: hidden from profile lists (isBuiltin + isTemplate) and
     * filtered out whenever the config is serialized, so they (and the passwords in them)
     * never reach config.yaml.
     */
    private ensureRuntimeJumpProfile (profile: PartialProfile<Profile>): void {
        const profiles: PartialProfile<Profile>[] = this.config.store.profiles ?? (this.config.store.profiles = [])
        const idx = profiles.findIndex(p => p.id === profile.id)
        if (idx !== -1 && !this.runtimeJumpProfileIds.has(profile.id!)) {
            // a persisted profile that one of the user's own profiles points to: keep it as it was
            profiles[idx] = { ...profiles[idx], ...profile }
            return
        }
        const runtime = { ...profile, isBuiltin: true, isTemplate: true } as PartialProfile<Profile>
        this.runtimeJumpProfileIds.add(profile.id!)
        if (idx === -1) {
            profiles.push(runtime)
        } else {
            profiles[idx] = runtime
        }
        this.protectProfilesFromSaving(profiles)
    }

    private protectProfilesFromSaving (profiles: PartialProfile<Profile>[] | undefined): void {
        if (!Array.isArray(profiles) || !this.runtimeJumpProfileIds.size || Object.prototype.hasOwnProperty.call(profiles, 'toJSON')) return
        const runtimeIds = this.runtimeJumpProfileIds
        Object.defineProperty(profiles, 'toJSON', {
            value: function (this: PartialProfile<Profile>[]) {
                return Array.prototype.filter.call(this, (p: PartialProfile<Profile>) => !(p && p.id && runtimeIds.has(p.id)))
            },
            enumerable: false,
            configurable: true,
            writable: true,
        })
    }

    private static isPluginJumpProfileId (id: unknown): boolean {
        return typeof id === 'string' && id.startsWith(JUMP_PROFILE_PREFIX)
    }

    /**
     * Runs once on startup:
     * 1. removes the "(jump)" profiles that older versions saved into config.yaml (one per
     *    host + jump host pair, with the jump host password in plain text), unless one of
     *    the user's own profiles uses it as its jump host;
     * 2. registers in-memory jump profiles for all hosts, without touching the vault, so
     *    tabs Tabby restores from the previous session still find their jump host.
     */
    async initJumpProfiles (): Promise<number> {
        let removed = 0
        const profiles: PartialProfile<Profile>[] | undefined = this.config.store.profiles
        if (Array.isArray(profiles)) {
            const referenced = new Set(profiles
                .filter(p => p && !ConnectionManagerService.isPluginJumpProfileId(p.id))
                .map(p => (p.options as any)?.jumpHost)
                .filter(Boolean))
            const keep = profiles.filter(p => !p || !ConnectionManagerService.isPluginJumpProfileId(p.id) || referenced.has(p.id))
            removed = profiles.length - keep.length
            if (removed > 0) {
                this.config.store.profiles = keep
                await this.config.save()
                console.info(`[ConnectionManager] Removed ${removed} saved jump host profiles from config.yaml`)
            }
        }
        const hosts = this.getHosts()
        const resolved = new Map<string, PartialProfile<Profile>>()
        for (const host of hosts) {
            if (host.type !== 'ssh' || !host.jumpHost?.enabled) continue
            try {
                const profile = await this.resolveJumpHostProfile(host, null, new Set<string>([host.id]), false)
                if (profile) resolved.set(host.id, profile)
            } catch { /* a broken jump config must not stop startup */ }
        }
        // Tabs restored from a session of an older version point to the old per-host ids
        // ("connection-manager:jump:<host id>:<jump id>"): register those ids as aliases
        for (const id of this.recoveredJumpProfileIds()) {
            const profiles: PartialProfile<Profile>[] = this.config.store.profiles ?? []
            if (profiles.some(p => p.id === id)) continue
            const hostId = id.slice(JUMP_PROFILE_PREFIX.length).split(':')[0]
            const target = resolved.get(hostId)
            if (target) this.ensureRuntimeJumpProfile({ ...target, id })
        }
        return removed
    }

    /** Jump profile ids referenced by the tabs Tabby is about to restore */
    private recoveredJumpProfileIds (): string[] {
        try {
            const raw: string = window.localStorage.tabsRecovery ?? ''
            const ids = new Set<string>()
            const re = /"jumpHost"\s*:\s*"(connection-manager:jump:[^"]+)"/g
            let m: RegExpExecArray | null
            while ((m = re.exec(raw))) ids.add(m[1])
            return [...ids]
        } catch {
            return []
        }
    }

    private async resolveJumpHostProfile (host: ManagedHost, creds: HostCredentials | null, visited: Set<string>, useVault = true, secrets: SshSecretSource[] | null = null, own = true): Promise<PartialProfile<Profile> | null> {
        // hop rules: see resolveJumpStep (the same rules for Copy SSH command and the editor)
        const step = resolveJumpStep(host, this.getHosts(), visited)
        if (step?.kind === 'loop') {
            console.warn(`[ConnectionManager] Jump host cycle detected for ${step.host.id}`)
        }
        if (step?.kind !== 'hop' || !step.node.host) {
            return null
        }
        const jumpHost = step.node
        // creds: credentials tree of this host position; jumpCreds: authentication of this hop;
        // chainCreds: where the credentials of the next hop are
        let jumpCreds: HostCredentials | null = creds?.jumpHost ?? null
        let chainCreds: HostCredentials | null = jumpCreds
        // whether these credentials come from the same settings as `creds` (`own`) or from another host of the list
        let jumpOwn = own
        let chainOwn = own
        if (step.existing) {
            jumpCreds = useVault ? await this.getCredentials(step.existing.id) : null
            // own list of hops: the next hop's credentials are in this host's tree, otherwise in the jump host's own
            chainCreds = step.ownList ? (creds?.jumpHost ?? null) : jumpCreds
            jumpOwn = false
            chainOwn = step.ownList ? own : false
        }
        const jumpOptions = await this.buildProfileOptions(jumpHost, jumpCreds, visited, useVault, chainCreds, secrets, jumpOwn, chainOwn)
        // Every tab gets its own connection to the jump host (like `ssh -J`): with Tabby's shared
        // connection one stalled or silently dropped jump connection hung all tabs behind it, and new
        // tabs waited on it forever (empty tab) until Tabby was restarted.
        jumpOptions.reuseSession = false
        jumpOptions.readyTimeout = CONNECT_TIMEOUT_MS
        // One profile per jump host (not per target host): hosts behind the same bastion share it.
        // Inline jump configs belong to their host, their id ("inline:<host id>") is unique already.
        const profile: PartialProfile<Profile> = {
            id: `${JUMP_PROFILE_PREFIX}${jumpHost.id}`,
            type: 'ssh',
            name: `${jumpHost.name || jumpHost.host} (jump)`,
            group: JUMP_PROFILE_GROUP,
            options: jumpOptions,
        }
        this.ensureRuntimeJumpProfile(profile)
        return profile
    }

    /**
     * `secrets` collects the logins to put into Tabby's SSH storage (see writeSshSecrets); without it they
     * are written right away. `own` / `chainOwn`: `creds` / `chainCreds` come from the edited host's own settings.
     */
    private async buildProfileOptions (host: ManagedHost, creds: HostCredentials | null, visited = new Set<string>(), useVault = true, chainCreds: HostCredentials | null = creds, secrets: SshSecretSource[] | null = null, own = true, chainOwn = own): Promise<Record<string, any>> {
        if (host.type === 'ssh') {
            if (host.id) {
                visited.add(host.id)
            }
            const options: Record<string, any> = {
                host: host.host ?? '',
                port: host.port ?? 22,
                user: host.username ?? '',
                jumpHost: null,
                proxyCommand: null,
            }
            this.applySshCredentials(options, creds)
            if (useVault && creds && (creds.authType === 'password' || creds.authType === 'privateKey')) {
                const source: SshSecretSource = {
                    options,
                    creds: {
                        password: creds.authType === 'password' ? creds.password : undefined,
                        privateKey: creds.authType === 'privateKey' ? creds.privateKey : undefined,
                        passphrase: creds.authType === 'privateKey' ? creds.passphrase : undefined,
                    },
                    own,
                    ref: creds,
                }
                if (secrets) secrets.push(source)
                else await this.writeSshSecrets([source], false)
            }
            const jumpProfile = await this.resolveJumpHostProfile(host, chainCreds, visited, useVault, secrets, chainOwn)
            if (jumpProfile) {
                options.jumpHost = jumpProfile.id
            }
            return options
        }

        if (host.type === 'telnet') {
            return {
                host: host.host ?? '',
                port: host.port ?? 23,
            }
        }

        if (host.type === 'serial') {
            return {
                port: host.host ?? '',
                baudrate: host.port ?? 9600,
            }
        }

        return {}
    }
}
