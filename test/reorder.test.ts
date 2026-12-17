import { test } from 'node:test'
import * as assert from 'node:assert/strict'
import { moveNextTo, neighbourId } from '../src/reorder'

const list = (...ids: string[]) => ids.map(id => ({ id }))
const ids = (items: { id: string }[]) => items.map(i => i.id).join(',')

test('drag down lands after the target, so the last place is reachable', () => {
    assert.equal(ids(moveNextTo(list('a', 'b', 'c'), 'a', 'c')), 'b,c,a')
    assert.equal(ids(moveNextTo(list('a', 'b', 'c', 'd'), 'a', 'b')), 'b,a,c,d')
})

test('drag up lands before the target, so the first place is reachable', () => {
    assert.equal(ids(moveNextTo(list('a', 'b', 'c'), 'c', 'a')), 'c,a,b')
    assert.equal(ids(moveNextTo(list('a', 'b', 'c', 'd'), 'd', 'c')), 'a,b,d,c')
})

test('drop on itself or unknown ids keeps the order and the same array', () => {
    const items = list('a', 'b')
    assert.equal(moveNextTo(items, 'a', 'a'), items)
    assert.equal(moveNextTo(items, 'x', 'a'), items)
    assert.equal(moveNextTo(items, 'a', 'x'), items)
})

test('keeps the other fields and does not change the input', () => {
    const items = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }]
    const moved = moveNextTo(items, 'a', 'b')
    assert.deepEqual(moved, [{ id: 'b', name: 'B' }, { id: 'a', name: 'A' }])
    assert.equal(ids(items), 'a,b')
})

test('Move up / Move down use the neighbour the user sees', () => {
    const visible = list('a', 'c', 'e')  // filtered: b and d are hidden by search
    assert.equal(neighbourId(visible, 'c', -1), 'a')
    assert.equal(neighbourId(visible, 'c', 1), 'e')
    assert.equal(neighbourId(visible, 'a', -1), null)
    assert.equal(neighbourId(visible, 'e', 1), null)
    assert.equal(neighbourId(visible, 'x', 1), null)
    // moving c up past a in the full list
    assert.equal(ids(moveNextTo(list('a', 'b', 'c', 'd', 'e'), 'c', 'a')), 'c,a,b,d,e')
    assert.equal(ids(moveNextTo(list('a', 'b', 'c', 'd', 'e'), 'c', 'e')), 'a,b,d,e,c')
})
