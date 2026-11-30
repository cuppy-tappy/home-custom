import { Component, OnInit } from '@angular/core'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'
import { ConnectionManagerService } from '../services/connectionManager.service'
import { HostGroup, normalizeTags } from '../api'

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

@Component({
    selector: 'group-editor',
    template: require('./groupEditor.component.html'),
})
export class GroupEditorComponent implements OnInit {
    editMode = false
    group: Partial<HostGroup> = {
        name: '',
        color: '',
    }
    /** Tags as typed in the editor; parsed into group.tags on save */
    tagsText = ''

    readonly colorPresets = [
        '#e74c3c', '#e67e22', '#f1c40f',
        '#2ecc71', '#1abc9c', '#3498db',
        '#9b59b6', '#e91e63', '#607d8b',
    ]

    readonly palette = CM_GROUP_PALETTE

    constructor (
        public activeModal: NgbActiveModal,
        private manager: ConnectionManagerService,
    ) { }

    ngOnInit (): void {
        this.tagsText = normalizeTags(this.group.tags).join(', ')
    }

    isPaletteColor (key: string | null | undefined): boolean {
        return !!cmGroupColor(key)
    }

    get isValid (): boolean {
        return !!this.group.name?.trim()
    }

    save (): void {
        if (!this.isValid) return
        const tags = normalizeTags(this.tagsText)
        if (this.editMode && this.group.id) {
            this.manager.updateGroup(this.group.id, { ...this.group, tags })
        } else {
            const created = this.manager.addGroup(this.group.name!, this.group.color)
            if (tags.length) this.manager.updateGroup(created.id, { tags })
        }
        this.activeModal.close()
    }

    cancel (): void {
        this.activeModal.dismiss()
    }
}
