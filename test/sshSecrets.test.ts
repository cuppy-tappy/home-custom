import { test } from 'node:test'
import * as assert from 'node:assert/strict'
import { mergeSshSecrets, passwordsSavedInTabby, sshPasswordKey, SSH_PASSWORD_SECRET, tabbyPasswordState, VaultSecretLike, withoutSshPassword } from '../src/sshSecrets'

const pw = (user: string, host: string, value: string, port = 22): VaultSecretLike =>
    ({ type: SSH_PASSWORD_SECRET, key: sshPasswordKey({ user, host, port }), value })

test('adds missing secrets for every hop in one pass', () => {
    const secrets: VaultSecretLike[] = [{ type: 'connection-manager:credentials', key: { hostId: 'a' }, value: '{}' }]
    const changed = mergeSshSecrets(secrets, [
        { ...pw('ops', 'bastion', 'b1'), own: false },
        { ...pw('root', 'app', 'a1'), own: true },
    ], false)
    assert.equal(changed, true)
    assert.equal(secrets.length, 3)
    assert.ok(secrets.some(s => s.key.host === 'bastion' && s.value === 'b1'))
    assert.ok(secrets.some(s => s.key.host === 'app' && s.value === 'a1'))
})

test('does not replace a password saved in Tabby when connecting', () => {
    const secrets = [pw('root', 'app', 'typed-in-tabby')]
    const changed = mergeSshSecrets(secrets, [{ ...pw('root', 'app', 'old-in-plugin'), own: true }], false)
    assert.equal(changed, false)
    assert.equal(secrets[0].value, 'typed-in-tabby')
})

test('replaces the host own password after saving it in the editor, not the jump host one', () => {
    const secrets = [pw('root', 'app', 'old'), pw('ops', 'bastion', 'typed-in-tabby')]
    const changed = mergeSshSecrets(secrets, [
        { ...pw('root', 'app', 'new'), own: true },
        { ...pw('ops', 'bastion', 'old-in-plugin'), own: false },
    ], true)
    assert.equal(changed, true)
    assert.equal(secrets.length, 2)
    assert.equal(secrets.find(s => s.key.host === 'app')!.value, 'new')
    assert.equal(secrets.find(s => s.key.host === 'bastion')!.value, 'typed-in-tabby')
})

test('same value or another port: no false match', () => {
    const secrets = [pw('root', 'app', 'x', 2222)]
    assert.equal(mergeSshSecrets(secrets, [{ ...pw('root', 'app', 'x', 2222), own: true }], true), false)
    assert.equal(mergeSshSecrets(secrets, [{ ...pw('root', 'app', 'y', 22), own: false }], false), true)
    assert.equal(secrets.length, 2)
})

test('passwordsSavedInTabby: takes a password saved in Tabby, skips unchanged and another hop\'s one', () => {
    const secrets = [pw('ops', 'bastion', 'jump-new'), pw('root', 'app', 'app-pw')]
    const hops = [
        { key: sshPasswordKey({ user: 'ops', host: 'bastion' }), password: 'jump-old' },
        { key: sshPasswordKey({ user: 'root', host: 'app' }), password: 'app-pw' },
        { key: sshPasswordKey({ user: 'x', host: 'none' }), password: 'p' },
    ]
    assert.deepEqual(passwordsSavedInTabby(secrets, hops), ['jump-new', null, null])
    // the jump host's password saved under the target's key (Tabby's keyboard-interactive prompt)
    const wrong = [pw('ops', 'bastion', 'jump-pw'), pw('root', 'app', 'jump-pw')]
    assert.deepEqual(passwordsSavedInTabby(wrong, [
        { key: sshPasswordKey({ user: 'ops', host: 'bastion' }), password: 'jump-pw' },
        { key: sshPasswordKey({ user: 'root', host: 'app' }), password: 'app-pw' },
    ]), [null, null])
})

test('tabbyPasswordState / withoutSshPassword: same lookup as Tabby', () => {
    const secrets = [pw('root', 'app', 'x'), pw('deploy', '', 'shared'), { type: 'connection-manager:credentials', key: { hostId: 'a' }, value: '{}' }]
    assert.equal(tabbyPasswordState(secrets, sshPasswordKey({ user: 'root', host: 'app' })), 'host')
    assert.equal(tabbyPasswordState(secrets, sshPasswordKey({ user: 'root', host: 'app', port: 2222 })), null)
    assert.equal(tabbyPasswordState(secrets, sshPasswordKey({ user: 'deploy', host: 'db' })), 'default')
    assert.equal(tabbyPasswordState(secrets, sshPasswordKey({ user: 'other', host: 'app' })), null)
    const left = withoutSshPassword(secrets, sshPasswordKey({ user: 'root', host: 'app' }))
    assert.equal(left.length, 2)
    assert.equal(tabbyPasswordState(left, sshPasswordKey({ user: 'root', host: 'app' })), null)
    assert.equal(withoutSshPassword(secrets, sshPasswordKey({ user: 'deploy', host: 'db' })).length, 3)
})
