import { test } from 'node:test'
import * as assert from 'node:assert/strict'
import { HostGroup, ManagedHost } from '../src/api'
import { planImport } from '../src/importMerge'

const ids = () => { let n = 0; return () => `new-${++n}` }

const backup = {
    groups: [{ id: 'g-old', name: 'Prod' }, { id: 'g-new', name: 'Lab' }],
    hosts: [
        { id: 'b', name: 'bastion', type: 'ssh', host: 'b.example.com', username: 'j', groupId: 'g-old' },
        { id: 'a', name: 'app', type: 'ssh', host: 'a.example.com', groupId: 'g-new', profileId: 'local:evil', lastConnected: 5, hasCredentials: true,
            jumpHost: { enabled: true, mode: 'manual', host: 'x', next: { enabled: true, mode: 'existing', hostId: 'b' } } },
        { id: 'a', name: 'app2', type: 'ssh', host: 'a2.example.com', jumpHost: { enabled: true, mode: 'existing', hostId: 'b' } },
        { id: 'd', name: 'gone', type: 'ssh', host: 'g', deleted: true },
        { id: 'n', type: 'ssh', host: 'no-name' },
        null,
    ],
}

test('new groups and hosts get new ids, links follow them', () => {
    const existingGroups: HostGroup[] = [{ id: 'g1', name: 'prod ' }]
    const plan = planImport(JSON.stringify(backup), existingGroups, [], ids())
    assert.equal(plan.groupsSkipped, 1, 'Prod already exists (name, case-insensitive)')
    assert.equal(plan.groupsAdded, 1)
    assert.deepEqual(plan.groups, [{ id: 'new-1', name: 'Lab' }])
    assert.equal(plan.hostsAdded, 3)
    const [bastion, app, app2] = plan.hosts
    assert.deepEqual(plan.hosts.map(h => h.id), ['new-2', 'new-3', 'new-4'])
    assert.equal(bastion.groupId, 'g1', 'into the existing group')
    assert.equal(app.groupId, 'new-1')
    assert.equal(app.jumpHost?.next?.hostId, 'new-2', 'nested jump link remapped')
    assert.equal(app2.jumpHost?.hostId, 'new-2', 'a repeated id does not take over the link')
    assert.equal(app.profileId, undefined)
    assert.equal(app.lastConnected, undefined)
    assert.equal(app.hasCredentials, false)
    assert.equal(existingGroups.length, 1, 'existing list not changed')
})

test('re-importing the same backup adds nothing', () => {
    const first = planImport(JSON.stringify(backup), [], [], ids())
    const again = planImport(JSON.stringify(backup), first.groups, first.hosts, ids())
    assert.equal(again.groupsAdded, 0)
    assert.equal(again.hostsAdded, 0)
    assert.equal(again.groupsSkipped, 2)
    assert.equal(again.hostsSkipped, 3)
})

test('skipped host keeps jump links pointing to the existing one', () => {
    const existing: ManagedHost[] = [{ id: 'mine', name: 'bastion', type: 'ssh', host: 'b.example.com', username: 'j' }]
    const plan = planImport(JSON.stringify({ hosts: backup.hosts }), [], existing, ids())
    assert.equal(plan.hostsSkipped, 1)
    assert.equal(plan.hosts.find(h => h.name === 'app2')?.jumpHost?.hostId, 'mine')
})

test('broken files throw before anything is planned', () => {
    for (const bad of ['not json', 'null', '"x"', '{"hosts": {}}', '{"groups": "a"}']) {
        assert.throws(() => planImport(bad, [], [], ids()), bad)
    }
    const empty = planImport('{}', [], [], ids())
    assert.equal(empty.hostsAdded + empty.groupsAdded, 0)
})

test('the import format example in both migration guides imports as described', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require('fs'), path = require('path')
    for (const readme of ['MIGRATION.md', 'MIGRATION.ru.md']) {
        const text: string = fs.readFileSync(path.join(__dirname, '..', '..', readme), 'utf8')
        const m = /<!-- import-example[^>]*-->\s*```json\n([\s\S]*?)```/.exec(text)
        assert.ok(m, `${readme}: import example not found`)
        const plan = planImport(m![1], [], [], ids())
        assert.equal(plan.groupsAdded, 1, readme)
        assert.equal(plan.hostsAdded, 4, readme)
        const bastion = plan.hosts.find(h => h.name === 'bastion')!
        const app = plan.hosts.find(h => h.name === 'app-01')!
        assert.equal(app.groupId, plan.groups[0].id, `${readme}: host is in the imported group`)
        assert.equal(app.jumpHost?.hostId, bastion.id, `${readme}: jump host link follows the new id`)
        assert.deepEqual(plan.hosts.map(h => h.type).sort(), ['serial', 'ssh', 'ssh', 'telnet'])
    }
})
