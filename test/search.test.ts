import { test } from 'node:test'
import * as assert from 'node:assert/strict'
import { HostGroup, ManagedHost } from '../src/api'
import { hostMatchesQuery, mergeHostTags } from '../src/search'

const prod: HostGroup = { id: 'g1', name: 'DC1 Prod', tags: ['prod', 'eu'] }
const web: ManagedHost = { id: 'h1', name: 'web-01', type: 'ssh', host: '10.0.0.5', username: 'admin', groupId: 'g1', tags: ['web', 'Prod'], notes: 'nginx front' }
const db: ManagedHost = { id: 'h2', name: 'db-01', type: 'ssh', host: 'db.local', username: 'postgres', tags: 'db, backup' as any }
const tty: ManagedHost = { id: 'h3', name: 'console', type: 'serial', host: '/dev/ttyUSB0' }
const m = (h: ManagedHost, q: string, g: HostGroup | null = h.groupId ? prod : null) => hostMatchesQuery(h, g, q)

test('group tags are merged without duplicates', () => {
    assert.deepEqual(mergeHostTags(web, prod), ['web', 'Prod', 'eu'])
    assert.deepEqual(mergeHostTags(db, null), ['db', 'backup'])
})

test('empty query matches everything', () => {
    assert.ok(m(web, ''))
})

test('plain words search name, address, user, tags, notes, group', () => {
    for (const q of ['web-0', '10.0.0', 'adm', 'eu', 'nginx', 'dc1']) assert.ok(m(web, q), q)
    assert.ok(!m(db, 'nginx'))
})

test('filters', () => {
    assert.ok(m(web, 'tag:prod'))
    assert.ok(m(web, 'tag:eu'), 'tag from the group')
    assert.ok(!m(db, 'tag:prod'))
    assert.ok(m(db, 'tag:backup'), 'tags saved as a string')
    assert.ok(m(web, 'group:dc1'))
    assert.ok(!m(db, 'group:dc1'))
    assert.ok(m(db, 'user:post'))
    assert.ok(m(tty, 'type:serial'))
    assert.ok(!m(web, 'type:ser'), 'type is an exact match')
    assert.ok(m(web, 'name:WEB'))
})

test('slash left from the command list', () => {
    assert.ok(m(web, '/tag:prod'))
    assert.ok(!m(db, '/tag:prod'))
})

test('AND / OR', () => {
    assert.ok(m(web, 'tag:prod && web'))
    assert.ok(!m(web, 'tag:prod && db'))
    assert.ok(m(db, 'web || db'))
    assert.ok(m(web, 'web || db'))
    assert.ok(!m(tty, 'web || db'))
    assert.ok(m(web, 'tag:prod && '), 'an empty term does not filter')
})
