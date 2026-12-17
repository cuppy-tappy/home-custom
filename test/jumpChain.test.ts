import { test } from 'node:test'
import * as assert from 'node:assert/strict'
import { ManagedHost } from '../src/api'
import { buildSshCommand, describeJumpHops, hostsLosingJumpHost, resolveJumpStep } from '../src/jumpChain'

const ssh = (id: string, extra: Partial<ManagedHost> = {}): ManagedHost => ({ id, name: id, type: 'ssh', host: `${id}.example.com`, username: 'admin', ...extra })

test('plain host', () => {
    assert.equal(buildSshCommand(ssh('db', { port: 2222 }), []), 'ssh admin@db.example.com -p 2222')
    assert.equal(buildSshCommand(ssh('db', { username: '' }), []), 'ssh db.example.com')
})

test('jump host from the list, with its own jump host', () => {
    const edge = ssh('edge', { username: 'ops' })
    const bastion = ssh('bastion', { port: 2200, jumpHost: { enabled: true, mode: 'existing', hostId: 'edge' } })
    const app = ssh('app', { username: 'deploy', jumpHost: { enabled: true, mode: 'existing', hostId: 'bastion' } })
    assert.equal(buildSshCommand(app, [edge, bastion, app]), "ssh -J 'ops@edge.example.com,admin@bastion.example.com:2200' deploy@app.example.com")
})

test("host's own list of hops wins over the jump host's own settings", () => {
    const edge = ssh('edge')
    const other = ssh('other')
    const bastion = ssh('bastion', { jumpHost: { enabled: true, mode: 'existing', hostId: 'edge' } })
    const app = ssh('app', { jumpHost: { enabled: true, mode: 'existing', hostId: 'bastion', next: { enabled: true, mode: 'existing', hostId: 'other' } } })
    assert.equal(buildSshCommand(app, [edge, other, bastion, app]), "ssh -J 'admin@other.example.com,admin@bastion.example.com' admin@app.example.com")
})

test('manual hops chain with next, IPv6 in brackets', () => {
    const app = ssh('app', {
        jumpHost: { enabled: true, mode: 'manual', host: 'jump1', username: 'j', port: 2022, next: { enabled: true, mode: 'manual', host: 'fe80::1', username: 'k' } },
    })
    assert.equal(buildSshCommand(app, [app]), "ssh -J 'k@[fe80::1],j@jump1:2022' admin@app.example.com")
})

test('legacy config without mode', () => {
    const bastion = ssh('bastion')
    const app = ssh('app', { jumpHost: { enabled: true, hostId: 'bastion' } as any })
    assert.equal(buildSshCommand(app, [bastion, app]), 'ssh -J admin@bastion.example.com admin@app.example.com')
    const manual = ssh('m', { jumpHost: { enabled: true, host: 'j.example.com', username: 'u' } as any })
    assert.equal(buildSshCommand(manual, [manual]), 'ssh -J u@j.example.com admin@m.example.com')
})

test('disabled, missing and looping jump hosts end the chain', () => {
    const app = ssh('app', { jumpHost: { enabled: false, mode: 'existing', hostId: 'x' } })
    assert.equal(buildSshCommand(app, [app]), 'ssh admin@app.example.com')
    const lost = ssh('lost', { jumpHost: { enabled: true, mode: 'existing', hostId: 'gone' } })
    assert.equal(buildSshCommand(lost, [lost]), 'ssh admin@lost.example.com')
    const a = ssh('a', { jumpHost: { enabled: true, mode: 'existing', hostId: 'b' } })
    const b = ssh('b', { jumpHost: { enabled: true, mode: 'existing', hostId: 'a' } })
    assert.equal(buildSshCommand(a, [a, b]), 'ssh -J admin@b.example.com admin@a.example.com')
    const self = ssh('self', { jumpHost: { enabled: true, mode: 'existing', hostId: 'self' } })
    assert.equal(buildSshCommand(self, [self]), 'ssh admin@self.example.com')
})

test('telnet jump host is not used', () => {
    const t = { id: 't', name: 't', type: 'telnet', host: 'tel' } as ManagedHost
    const app = ssh('app', { jumpHost: { enabled: true, mode: 'existing', hostId: 't' } })
    assert.equal(buildSshCommand(app, [t, app]), 'ssh admin@app.example.com')
})

test('unsafe values are not copied', () => {
    for (const bad of ['a;b\n', "it's", 'x&y', 'a|b', '<x>', 'a^b']) {
        assert.equal(buildSshCommand(ssh('h', { host: bad }), []), null, bad)
        assert.equal(buildSshCommand(ssh('h', { username: bad }), []), null, bad)
    }
    assert.equal(buildSshCommand(ssh('h', { host: '-oProxyCommand=x' }), []), null)
    assert.equal(buildSshCommand(ssh('h', { username: '-l' }), []), null)
    const app = ssh('app', { jumpHost: { enabled: true, mode: 'manual', host: 'a,b' } })
    assert.equal(buildSshCommand(app, [app]), null)
    const app2 = ssh('app', { jumpHost: { enabled: true, mode: 'manual', host: '-oX' } })
    assert.equal(buildSshCommand(app2, [app2]), null)
})

test('values with spaces or $ are single-quoted', () => {
    assert.equal(buildSshCommand(ssh('h', { host: 'my host', username: 'a$b' }), []), "ssh 'a$b'@'my host'")
})

test('non-SSH hosts', () => {
    assert.equal(buildSshCommand({ id: 's', name: 's', type: 'serial', host: '/dev/ttyUSB0' }, []), 'serial:/dev/ttyUSB0')
    assert.equal(buildSshCommand({ id: 't', name: 'my tel', type: 'telnet' }, []), "telnet:'my tel'")
})

test('resolveJumpStep: own list gets a separate node id, visited is updated', () => {
    const bastion = ssh('bastion', { jumpHost: { enabled: true, mode: 'existing', hostId: 'edge' } })
    const app = ssh('app', { jumpHost: { enabled: true, mode: 'existing', hostId: 'bastion', next: { enabled: true, mode: 'manual', host: 'x' } } })
    const visited = new Set(['app'])
    const step = resolveJumpStep(app, [bastion, app], visited)
    assert.equal(step?.kind, 'hop')
    if (step?.kind !== 'hop') return
    assert.equal(step.node.id, 'bastion@app')
    assert.equal(step.ownList, true)
    assert.equal(step.existing?.id, 'bastion')
    assert.equal(step.node.jumpHost?.host, 'x')
    assert.deepEqual([...visited].sort(), ['app', 'bastion', 'bastion@app'])
})

test('resolveJumpStep: unselected and missing', () => {
    assert.deepEqual(resolveJumpStep({ id: 'a', jumpHost: { enabled: true, mode: 'existing' } }, [], new Set()), { kind: 'unselected' })
    assert.deepEqual(resolveJumpStep({ id: 'a', jumpHost: { enabled: true, mode: 'existing', hostId: 'z' } }, [], new Set()), { kind: 'missing', hostId: 'z' })
    assert.equal(resolveJumpStep({ id: 'a' }, [], new Set()), null)
})

test('describeJumpHops: hops in connection order, chain stops where it breaks', () => {
    const edge = ssh('edge', { username: 'ops' })
    const bastion = ssh('bastion', { port: 2200, jumpHost: { enabled: true, mode: 'existing', hostId: 'edge' } })
    const app = ssh('app', { jumpHost: { enabled: true, mode: 'existing', hostId: 'bastion' } })
    assert.deepEqual(describeJumpHops(app, [edge, bastion, app]), ['ops@edge.example.com', 'admin@bastion.example.com:2200'])
    assert.deepEqual(describeJumpHops(ssh('plain'), []), [])
    const missing = ssh('m', { jumpHost: { enabled: true, mode: 'existing', hostId: 'gone' } })
    assert.deepEqual(describeJumpHops(missing, [missing]), [])
})

test('hostsLosingJumpHost: direct and indirect users of a deleted host', () => {
    const edge = ssh('edge')
    const bastion = ssh('bastion', { jumpHost: { enabled: true, mode: 'existing', hostId: 'edge' } })
    const app = ssh('app', { jumpHost: { enabled: true, mode: 'existing', hostId: 'bastion' } })
    const own = ssh('own', { jumpHost: { enabled: true, mode: 'existing', hostId: 'other', next: { enabled: true, mode: 'existing', hostId: 'edge' } } })
    const other = ssh('other')
    const plain = ssh('plain')
    const manual = ssh('manual', { jumpHost: { enabled: true, mode: 'manual', host: 'jump.example.com' } })
    const hosts = [edge, bastion, app, own, other, plain, manual]
    const names = (list: ManagedHost[]) => list.map(h => h.id).sort().join(',')
    assert.equal(names(hostsLosingJumpHost(hosts, new Set(['edge']))), 'app,bastion,own')
    assert.equal(names(hostsLosingJumpHost(hosts, new Set(['bastion']))), 'app')
    // deleted together with its users: nothing left to warn about
    assert.equal(names(hostsLosingJumpHost(hosts, new Set(['bastion', 'app']))), '')
    assert.equal(names(hostsLosingJumpHost(hosts, new Set(['plain']))), '')
    // already broken before the delete
    const stale = ssh('stale', { jumpHost: { enabled: true, mode: 'existing', hostId: 'gone' } })
    assert.equal(names(hostsLosingJumpHost([...hosts, stale], new Set(['plain']))), '')
})
