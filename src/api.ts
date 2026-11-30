// Types shared by the plugin. The original api.ts was not shipped with the
// package (type-only files are erased at compile time), so it was
// reconstructed from how these objects are used across the sources.

export type HostConnectionType = string

export type HostAuthType = 'none' | 'password' | 'privateKey' | 'agent'

export interface HostGroup {
    id: string
    name: string
    /** Palette key (see CM_GROUP_PALETTE) or a legacy hex color */
    color?: string
    expanded?: boolean
    parentId?: string | null
    /** Tags every host of the group gets in search, on top of its own tags */
    tags?: string[]
}

/** Jump host (bastion) settings; `next` chains another hop for manual hosts */
export interface JumpHostConfig {
    enabled: boolean
    /** 'existing' — another managed host, 'manual' — configured inline */
    mode?: 'existing' | 'manual'
    hostId?: string
    name?: string
    host?: string
    port?: number
    username?: string
    authType?: HostAuthType
    next?: JumpHostConfig
}

export interface ManagedHost {
    id: string
    name: string
    type: HostConnectionType
    host?: string
    port?: number
    username?: string
    groupId?: string | null
    tags?: string[]
    notes?: string
    profileId?: string
    lastConnected?: number
    hasCredentials?: boolean
    jumpHost?: JumpHostConfig
    /** Tombstone markers that may come from synced/imported configs */
    deleted?: boolean
    _deleted?: boolean
}

export interface HostCredentials {
    authType?: HostAuthType
    password?: string
    privateKey?: string
    passphrase?: string
    /** Credentials of an inline (manual) jump host */
    jumpHost?: HostCredentials
}

/** Tags as an array: older configs and imported files may hold a comma-separated string */
export function normalizeTags (raw: unknown): string[] {
    if (Array.isArray(raw)) return raw.map(t => String(t).trim()).filter(Boolean)
    if (typeof raw === 'string') return raw.split(',').map(t => t.trim()).filter(Boolean)
    return []
}
