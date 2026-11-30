// Search rules of the Home panel. No Angular / Tabby imports: this file is also compiled for the unit tests.
import { HostGroup, ManagedHost, normalizeTags } from './api'

/** Own tags of the host + tags of its group, without duplicates (case-insensitive) */
export function mergeHostTags (host: ManagedHost, group: HostGroup | null | undefined): string[] {
    const all = [...normalizeTags(host.tags), ...normalizeTags(group?.tags)]
    const seen = new Set<string>()
    return all.filter(t => {
        const key = t.toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
    })
}

/**
 * Does the host match the search query: `type:`, `name:`, `user:`, `tag:`, `group:` filters,
 * plain words, `&&` (all) or `||` (any). The host also gets the tags of its group.
 */
export function hostMatchesQuery (host: ManagedHost, group: HostGroup | null | undefined, query: string): boolean {
    if (!query) return true
    const groupName = group?.name ?? ''
    // the host's own tags plus the tags of its group
    const tags = mergeHostTags(host, group)

    const matchToken = (token: string): boolean => {
        // "/tag:prod" (slash left from the command list) works like "tag:prod"
        const t = token.trim().replace(/^\/(?=(tag|group|user|type|name):)/, '')
        if (!t) return true

        const colonIdx = t.indexOf(':')
        if (colonIdx > 0) {
            const prefix = t.slice(0, colonIdx)
            const val = t.slice(colonIdx + 1)
            switch (prefix) {
                case 'type':
                    return (host.type ?? '').toLowerCase() === val
                case 'name':
                    return host.name.toLowerCase().includes(val)
                case 'user':
                    return (host.username ?? '').toLowerCase().includes(val)
                case 'tag':
                    return tags.some(tag => tag.toLowerCase().includes(val))
                case 'group':
                    return groupName.toLowerCase().includes(val)
            }
        }

        return (
            host.name.toLowerCase().includes(t) ||
            (host.host ?? '').toLowerCase().includes(t) ||
            (host.username ?? '').toLowerCase().includes(t) ||
            tags.some(tag => tag.toLowerCase().includes(t)) ||
            (host.notes ?? '').toLowerCase().includes(t) ||
            groupName.toLowerCase().includes(t)
        )
    }

    const q = query.toLowerCase()
    if (q.includes('||')) {
        return q.split('||').some(token => matchToken(token))
    }
    if (q.includes('&&')) {
        return q.split('&&').every(token => matchToken(token))
    }
    return matchToken(q)
}
