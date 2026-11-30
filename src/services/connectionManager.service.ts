import { Injectable, Inject, Injector } from '@angular/core'
import { ConfigService, ProfilesService, ProfileProvider, Profile, PartialProfile, VaultService, AppService, TabsService, SplitTabComponent, BaseTabComponent } from 'tabby-core'
import { v4 as uuidv4 } from 'uuid'
import { HostGroup, ManagedHost, HostCredentials } from '../api'
import { resolveJumpStep } from '../jumpChain'
import { planImport } from '../importMerge'

declare const __non_webpack_require__: NodeRequire

const VAULT_TYPE = 'connection-manager:credentials'
const JUMP_PROFILE_PREFIX = 'connection-manager:jump:'
const JUMP_PROFILE_GROUP = 'Tabby Home · jump hosts'

@Injectable({ providedIn: 'root' })
export class ConnectionManagerService {

    readonly connectedTabs = new Map<string, BaseTabComponent>()
    private credentialsCache = new Map<string, HostCredentials>()
    private cacheReady = false
    /** ids of the jump profiles this plugin keeps in memory only (never written to config.yaml) */
    private readonly runtimeJumpProfileIds = new Set<string>()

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
        await this.vault.addSecret({
            type: VAULT_TYPE,
            key: { hostId },
            value: JSON.stringify(creds),
        })
        this.credentialsCache.set(hostId, creds)
    }

    async getCredentials (hostId: string): Promise<HostCredentials | null> {
        if (!this.vault.isEnabled()) return null
        await this.ensureCache()
        return this.credentialsCache.get(hostId) ?? null
    }

    async deleteCredentials (hostId: string): Promise<void> {
        if (!this.vault.isEnabled()) return
        await this.vault.removeSecret(VAULT_TYPE, { hostId })
        this.credentialsCache.delete(hostId)
    }

    // ─── Connect ───────────────────────────────────────────────────────────────

    async connect (host: ManagedHost): Promise<BaseTabComponent | null> {
        const profile = await this.buildProfile(host)
        if (!profile) return null
        const params = await this.profilesService.newTabParametersForProfile(profile)
        if (!params) return null
        const tab = this.tabsService.create(params)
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
        return {
            id: `connection-manager:temp:${host.id}`,
            type: host.type,
            name: host.name,
            group: '',
            options: await this.buildProfileOptions(host, credentials),
        }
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

    /** Puts a host's password / key passphrase into Tabby's SSH password storage (Vault) */
    async storeSshSecrets (options: Record<string, any>, creds: { password?: string, privateKey?: string, passphrase?: string } | null): Promise<void> {
        if (!creds || !this.vault.isEnabled()) return
        const storage = this.getPasswordStorage()
        if (!storage) return
        try {
            if (creds.password && options.user) {
                const profile = { type: 'ssh', options: { host: options.host, port: options.port ?? 22, user: options.user } }
                if ((await storage.loadPassword(profile)) !== creds.password) {
                    await storage.savePassword(profile, creds.password)
                }
            }
            if (creds.passphrase && creds.privateKey) {
                // the same id Tabby uses: sha512 of the key file contents
                const contents = (await __non_webpack_require__('fs').promises.readFile(creds.privateKey)).toString()
                const hash = __non_webpack_require__('crypto').createHash('sha512').update(contents).digest('hex')
                if ((await storage.loadPrivateKeyPassword(hash)) !== creds.passphrase) {
                    await storage.savePrivateKeyPassword(hash, creds.passphrase)
                }
            }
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

    private async resolveJumpHostProfile (host: ManagedHost, creds: HostCredentials | null, visited: Set<string>, useVault = true): Promise<PartialProfile<Profile> | null> {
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
        if (step.existing) {
            jumpCreds = useVault ? await this.getCredentials(step.existing.id) : null
            // own list of hops: the next hop's credentials are in this host's tree, otherwise in the jump host's own
            chainCreds = step.ownList ? (creds?.jumpHost ?? null) : jumpCreds
        }
        const jumpOptions = await this.buildProfileOptions(jumpHost, jumpCreds, visited, useVault, chainCreds)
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

    private async buildProfileOptions (host: ManagedHost, creds: HostCredentials | null, visited = new Set<string>(), useVault = true, chainCreds: HostCredentials | null = creds): Promise<Record<string, any>> {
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
                await this.storeSshSecrets(options, {
                    password: creds.authType === 'password' ? creds.password : undefined,
                    privateKey: creds.authType === 'privateKey' ? creds.privateKey : undefined,
                    passphrase: creds.authType === 'privateKey' ? creds.passphrase : undefined,
                })
            }
            const jumpProfile = await this.resolveJumpHostProfile(host, chainCreds, visited, useVault)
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
