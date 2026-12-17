// Jump host chain rules, shared by connecting (ConnectionManagerService), Copy SSH command
// (ConnectionPanelComponent) and the path shown in the host editor, so the three cannot drift apart.
// No Angular / Tabby imports: this file is also compiled for the unit tests.
import { ManagedHost } from './api'

/** One hop of the chain, as resolved for the host (or jump host) that connects through it */
export type JumpStep =
    /** "Host from the list" without a host picked yet */
    | { kind: 'unselected' }
    /** The picked host is gone (deleted) or is not SSH */
    | { kind: 'missing', hostId: string }
    /** The picked host is already in the chain: the chain ends here */
    | { kind: 'loop', host: ManagedHost }
    /**
     * A hop. `node` is the host to connect to; its own `jumpHost` is the next hop further away.
     * `existing` is the host from the list (null for a manually entered hop). `ownList` — the hop
     * is a host from the list, but the hops after it come from the owner's list of hops, not from
     * that host's own settings (so `node` gets a separate id).
     */
    | { kind: 'hop', node: ManagedHost, existing: ManagedHost | null, ownList: boolean }

/**
 * Resolves the jump host of `owner`. Returns null when `owner` has no jump host.
 * `visited` holds the ids already in the chain (start it with the target host id); it is updated.
 * A node with an empty address is returned as is: connecting stops there, the editor shows a placeholder.
 */
export function resolveJumpStep (owner: Pick<ManagedHost, 'id' | 'jumpHost'>, hosts: ManagedHost[], visited: Set<string>): JumpStep | null {
    const jump = owner.jumpHost
    if (!jump?.enabled) return null
    const mode = jump.mode ?? (jump.hostId ? 'existing' : 'manual')
    if (mode === 'existing' && (jump.hostId || !jump.host)) {
        if (!jump.hostId) return { kind: 'unselected' }
        const existing = hosts.find(h => h.id === jump.hostId && h.type === 'ssh')
        if (!existing) return { kind: 'missing', hostId: jump.hostId }
        if (visited.has(existing.id)) return { kind: 'loop', host: existing }
        visited.add(existing.id)
        if (jump.next?.enabled) {
            const node: ManagedHost = { ...existing, id: `${existing.id}@${owner.id}`, jumpHost: jump.next }
            visited.add(node.id)
            return { kind: 'hop', node, existing, ownList: true }
        }
        return { kind: 'hop', node: existing, existing, ownList: false }
    }
    const node: ManagedHost = {
        id: `inline:${owner.id}`,
        type: 'ssh',
        name: jump.name || jump.host || 'Jump Host',
        host: jump.host ?? '',
        port: jump.port ?? 22,
        username: jump.username ?? '',
        jumpHost: jump.next,
    }
    visited.add(node.id)
    return { kind: 'hop', node, existing: null, ownList: false }
}

/**
 * The jump hosts of `host` in connection order (the first one is connected to first), as `user@host:port`.
 * Same rules as connecting; stops where the chain breaks (not picked, not found, loop, empty address).
 */
export function describeJumpHops (host: ManagedHost, hosts: ManagedHost[]): string[] {
    const hops: string[] = []
    const visited = new Set<string>([host.id])
    const label = (h: ManagedHost) => `${h.username ? `${h.username}@` : ''}${h.host}${h.port && Number(h.port) !== 22 ? `:${h.port}` : ''}`
    const collect = (h: ManagedHost): void => {
        const step = resolveJumpStep(h, hosts, visited)
        if (step?.kind !== 'hop' || !step.node.host) return
        collect(step.node)
        hops.push(label(step.node))
    }
    collect(host)
    return hops
}

/**
 * Hosts left after deleting `removedIds` whose jump host chain then breaks because it goes
 * through one of the deleted hosts (directly or through a jump host's own jump host).
 * A chain that was already broken before is not counted.
 */
export function hostsLosingJumpHost (hosts: ManagedHost[], removedIds: Set<string>): ManagedHost[] {
    const remaining = hosts.filter(h => !removedIds.has(h.id))
    const brokenBy = (host: ManagedHost): string | null => {
        const visited = new Set<string>([host.id])
        let current: ManagedHost = host
        for (;;) {
            const step = resolveJumpStep(current, remaining, visited)
            if (!step) return null
            if (step.kind === 'missing') return step.hostId
            if (step.kind !== 'hop') return null
            current = step.node
        }
    }
    return remaining.filter(h => {
        const missing = brokenBy(h)
        return missing !== null && removedIds.has(missing)
    })
}

/**
 * `ssh …` command for the host, with `-J hop1,hop2` for jump hosts. Returns null when a value
 * would do more than intended once pasted into a terminal (see below). Never includes credentials.
 */
export function buildSshCommand (host: ManagedHost, hosts: ManagedHost[]): string | null {
    // Команда вставляется в терминал (bash/zsh или PowerShell), поэтому значения хоста не должны
    // выполнять лишнего: перевод строки, ' и метасимволы cmd.exe (& | < > ^) не копируем вовсе,
    // ведущий "-" в адресе/пользователе (подстановка опций ssh) тоже; обычные значения — как есть,
    // прочие — в одинарных кавычках (POSIX; в PowerShell одинарные кавычки тоже буквальные).
    // eslint-disable-next-line no-control-regex
    const isUnsafe = (v: string) => /[\u0000-\u001f\u007f'&|<>^]/.test(v)
    const quote = (v: string) => /^[A-Za-z0-9_./][A-Za-z0-9._%+:@\/-]*$/.test(v) ? v : `'${v.replace(/'/g, `'\\''`)}'`
    if (host.type !== 'ssh' || !host.host) {
        const kind = String(host.type || 'host')
        const target = String(host.host || host.name || '')
        if (isUnsafe(kind) || isUnsafe(target)) return null
        return `${quote(kind)}:${target ? quote(target) : ''}`
    }
    const addr = String(host.host)
    const user = host.username ? String(host.username) : ''
    if (isUnsafe(addr) || isUnsafe(user) || /^\s*-/.test(addr) || /^\s*-/.test(user)) return null
    const validPort = (p: any) => { const n = Number(p); return Number.isInteger(n) && n >= 1 && n <= 65535 ? n : null }
    // Цепочка jump host — те же правила, что при подключении (resolveJumpStep);
    // цикл / не найден / пустой адрес — цепочка обрывается, как при подключении
    const hops: string[] = []
    const visited = new Set<string>([host.id])
    const collectHops = (h: ManagedHost): boolean => {
        const step = resolveJumpStep(h, hosts, visited)
        if (step?.kind !== 'hop' || !step.node.host) return true
        const jh = step.node
        if (!collectHops(jh)) return false
        const jAddr = String(jh.host)
        const jUser = jh.username ? String(jh.username) : ''
        if (isUnsafe(jAddr) || isUnsafe(jUser) || /^\s*-/.test(jAddr) || /^\s*-/.test(jUser) || /,/.test(jAddr + jUser)) return false
        const jPort = validPort(jh.port)
        const jHost = jAddr.includes(':') ? `[${jAddr}]` : jAddr
        hops.push(`${jUser ? `${jUser}@` : ''}${jHost}${jPort && jPort !== 22 ? `:${jPort}` : ''}`)
        return true
    }
    if (!collectHops(host)) return null
    const jumpArg = hops.length ? ` -J ${quote(hops.join(','))}` : ''
    const port = validPort(host.port)
    const portArg = port && port !== 22 ? ` -p ${port}` : ''
    return `ssh${jumpArg} ${user ? `${quote(user)}@` : ''}${quote(addr)}${portArg}`
}
