// Merging an imported JSON backup into the existing hosts and groups.
// No Angular / Tabby imports: this file is also compiled for the unit tests.
import { HostGroup, ManagedHost } from './api'

export interface ImportPlan {
    groups: HostGroup[]
    hosts: ManagedHost[]
    groupsAdded: number
    hostsAdded: number
    groupsSkipped: number
    hostsSkipped: number
}

/**
 * What to add for the imported file: throws on a broken file (then nothing is changed).
 * Groups with an existing name and identical hosts are skipped; every new host and group gets
 * a new id from `newId`; jump host links and group links are moved to the new ids.
 */
export function planImport (json: string, existingGroups: HostGroup[], existingHosts: ManagedHost[], newId: () => string): ImportPlan {
    const data = JSON.parse(json)
    // validate the whole file before changing anything, so a broken file imports nothing
    if (!data || typeof data !== 'object') throw new Error('Invalid file')
    if (data.groups !== undefined && !Array.isArray(data.groups)) throw new Error('Invalid file')
    if (data.hosts !== undefined && !Array.isArray(data.hosts)) throw new Error('Invalid file')
    const groups: HostGroup[] = Array.isArray(data.groups) ? data.groups.filter((g: any) => g && typeof g === 'object' && typeof g.name === 'string') : []
    const hosts: ManagedHost[] = Array.isArray(data.hosts)
        ? data.hosts.filter((h: any) => h && typeof h === 'object' && !h.deleted && !h._deleted && typeof h.name === 'string')
        : []

    const knownGroups = [...existingGroups]
    const addGroups: HostGroup[] = []
    let groupsSkipped = 0
    let hostsSkipped = 0

    // groups: one with the same name already exists → use it instead of creating a copy
    const groupIdMap = new Map<string, string>()
    for (const g of groups) {
        const same = knownGroups.find(x => x.name.trim().toLowerCase() === g.name.trim().toLowerCase())
        if (same) {
            if (g.id) groupIdMap.set(g.id, same.id)
            groupsSkipped++
            continue
        }
        const id = newId()
        if (g.id && !groupIdMap.has(g.id)) groupIdMap.set(g.id, id)
        const group = { ...g, id }
        addGroups.push(group)
        knownGroups.push(group)
    }

    // hosts: an identical host already exists → skip it (re-importing a backup adds nothing);
    // every imported host gets its own new id, even if the file repeats an id
    const key = (h: Partial<ManagedHost>) => [h.type, h.name, h.host, h.port ?? '', h.username ?? ''].map(v => String(v ?? '').trim().toLowerCase()).join('\u0000')
    const existingByKey = new Map(existingHosts.map(h => [key(h), h]))
    const hostIdMap = new Map<string, string>()
    const plan: { host: ManagedHost, id: string }[] = []
    for (const h of hosts) {
        const same = existingByKey.get(key(h))
        if (same) {
            if (h.id && !hostIdMap.has(h.id)) hostIdMap.set(h.id, same.id)
            hostsSkipped++
            continue
        }
        const id = newId()
        if (h.id && !hostIdMap.has(h.id)) hostIdMap.set(h.id, id)
        plan.push({ host: h, id })
        existingByKey.set(key(h), { ...h, id })
    }
    const remapJump = (jump: any, depth = 0): any => {
        if (!jump || typeof jump !== 'object' || depth > 16) return undefined
        const copy = { ...jump }
        if (copy.hostId && hostIdMap.has(copy.hostId)) copy.hostId = hostIdMap.get(copy.hostId)
        if (copy.next) copy.next = remapJump(copy.next, depth + 1)
        return copy
    }
    const addHosts = plan.map(({ host: h, id }) => {
        const imported: ManagedHost = {
            ...h,
            id,
            groupId: h.groupId ? (groupIdMap.get(h.groupId) ?? null) : null,
            jumpHost: remapJump(h.jumpHost),
            lastConnected: undefined,
            hasCredentials: false,
        }
        // the plugin never sets profileId itself: from a file it could point a host at any Tabby profile
        delete imported.profileId
        return imported
    })
    return {
        groups: addGroups,
        hosts: addHosts,
        groupsAdded: addGroups.length,
        hostsAdded: addHosts.length,
        groupsSkipped,
        hostsSkipped,
    }
}
