// Entries of Tabby's own SSH password storage (tabby-ssh PasswordStorageService) in the Vault.
// No Angular / Tabby imports: this file is also compiled for the unit tests.

/** The secret types tabby-ssh uses in the Vault (not exported by tabby-ssh) */
export const SSH_PASSWORD_SECRET = 'ssh:password'
export const SSH_PASSPHRASE_SECRET = 'ssh:key-passphrase'

export interface VaultSecretLike {
    type: string
    key: Record<string, any>
    value: string
}

/** A secret the plugin wants in Tabby's storage. `own` — it comes from the edited host's own settings */
export interface WantedSshSecret extends VaultSecretLike {
    own: boolean
}

/** Key of a host password, exactly as tabby-ssh builds it (user + host + port) */
export function sshPasswordKey (options: { host?: string, port?: number, user?: string }): Record<string, any> {
    return { user: options.user, host: options.host, port: options.port ?? 22 }
}

function sameKey (a: Record<string, any>, b: Record<string, any>): boolean {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)])
    return [...keys].every(k => a[k] === b[k])
}

/**
 * Puts the wanted secrets into the decrypted vault's secret list (in place). Returns true when the
 * list changed. A secret already stored with another value (e.g. a password the user typed and saved
 * in Tabby's own prompt) is replaced only when `overwriteOwn` is set and the secret is the host's own —
 * i.e. when the user has just saved this host in the editor.
 */
export function mergeSshSecrets (secrets: VaultSecretLike[], wanted: WantedSshSecret[], overwriteOwn: boolean): boolean {
    let changed = false
    for (const w of wanted) {
        const idx = secrets.findIndex(s => s.type === w.type && sameKey(s.key ?? {}, w.key))
        if (idx !== -1) {
            if (secrets[idx].value === w.value) continue
            if (!(overwriteOwn && w.own)) continue
            secrets.splice(idx, 1)
        }
        secrets.push({ type: w.type, key: w.key, value: w.value })
        changed = true
    }
    return changed
}

/**
 * For each hop of a chain that just logged in: the password saved in Tabby's SSH storage when it differs
 * from the plugin's one (null — nothing to change). A value that is another hop's password is skipped:
 * Tabby's keyboard-interactive prompt saves a jump host's password under the target host's key.
 */
export function passwordsSavedInTabby (secrets: VaultSecretLike[], hops: { key: Record<string, any>, password?: string }[]): (string | null)[] {
    const stored = hops.map(h => secrets.find(s => s.type === SSH_PASSWORD_SECRET && sameKey(s.key ?? {}, h.key))?.value ?? null)
    return hops.map((h, i) => {
        const value = stored[i]
        if (!value || value === h.password) return null
        const otherHop = hops.some((o, j) => j !== i && (o.password === value || stored[j] === value))
        return otherHop ? null : value
    })
}

/**
 * Which password Tabby's SSH session will find for this login, with the same lookup as tabby-ssh
 * (VaultService.getSecret): 'host' — saved for this user@host:port, 'default' — saved for this user
 * and port with an empty host (Tabby's "default password" fallback), null — none.
 */
export function tabbyPasswordState (secrets: VaultSecretLike[], key: Record<string, any>): 'host' | 'default' | null {
    const matches = (q: Record<string, any>) => secrets.some(s => s.type === SSH_PASSWORD_SECRET && Object.keys(q).every(k => (s.key ?? {})[k] === q[k]))
    if (matches(key)) return 'host'
    if (key.host && matches({ ...key, host: '' })) return 'default'
    return null
}

/** The secret list without the password saved for exactly this login (the 'host' one of tabbyPasswordState) */
export function withoutSshPassword (secrets: VaultSecretLike[], key: Record<string, any>): VaultSecretLike[] {
    return secrets.filter(s => !(s.type === SSH_PASSWORD_SECRET && Object.keys(key).every(k => (s.key ?? {})[k] === key[k])))
}
