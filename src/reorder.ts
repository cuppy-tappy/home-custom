/** Order of items with ids (groups on the home tab) — no Angular / Tabby imports */

export interface WithId { id: string }

/**
 * Moves the item `draggedId` next to `targetId`: after the target when it comes from above,
 * before the target when it comes from below — so a drop on the last item makes it last.
 * Returns a new array; unknown ids or a drop on itself return the list unchanged.
 */
export function moveNextTo<T extends WithId> (items: T[], draggedId: string, targetId: string): T[] {
    const from = items.findIndex(i => i.id === draggedId)
    const to = items.findIndex(i => i.id === targetId)
    if (from === -1 || to === -1 || from === to) return items
    const result = [...items]
    const [dragged] = result.splice(from, 1)
    const target = result.findIndex(i => i.id === targetId)
    result.splice(from < to ? target + 1 : target, 0, dragged)
    return result
}

/**
 * The item `visible` shows next to `id` in `direction` (-1 = up, 1 = down), or null at the edge.
 * `visible` is the list the user sees (it may be filtered by search), in the stored order.
 */
export function neighbourId<T extends WithId> (visible: T[], id: string, direction: -1 | 1): string | null {
    const idx = visible.findIndex(i => i.id === id)
    if (idx === -1) return null
    return visible[idx + direction]?.id ?? null
}
