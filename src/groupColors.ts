// Group color palette. Used by the components and by ConnectionManagerService (tab color), so it lives
// outside the components (the group editor imports the service — importing it back would be a cycle).

export interface CmGroupPaletteColor {
    key: string
    label: string
    base: string
    css?: string
}

// Палитра цветов групп: в group.color хранится ключ палитры; оттенок подстраивается
// под тему смешиванием с цветом текста темы. Пустое / неизвестное значение = без цвета.
export const CM_GROUP_PALETTE: CmGroupPaletteColor[] = [
    { key: 'blue', label: 'Blue', base: '#3b82f6' },
    { key: 'teal', label: 'Teal', base: '#0d9488' },
    { key: 'red', label: 'Red', base: '#ef4444' },
    { key: 'amber', label: 'Amber', base: '#d97706' },
    { key: 'purple', label: 'Purple', base: '#a855f7' },
    { key: 'pink', label: 'Pink', base: '#ec4899' },
    { key: 'green', label: 'Green', base: '#16a34a' },
    { key: 'gray', label: 'Gray', base: '#8b93a1' },
].map(c => Object.assign(c, { css: `color-mix(in srgb, ${c.base} 75%, var(--bs-body-color))` }))

export function cmGroupColor (key: string | null | undefined): string | null {
    const c = CM_GROUP_PALETTE.find(p => p.key === key)
    return c ? c.css : null
}

/** The plain hex of a palette color (for places that need a simple CSS color, e.g. Tabby's tab color bar) */
export function cmGroupColorHex (key: string | null | undefined): string | null {
    return CM_GROUP_PALETTE.find(p => p.key === key)?.base ?? null
}
