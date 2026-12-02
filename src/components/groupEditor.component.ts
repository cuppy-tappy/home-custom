import { Component, HostBinding, OnInit } from '@angular/core'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'
import { ConnectionManagerService } from '../services/connectionManager.service'
import { HostGroup, normalizeTags } from '../api'

// the palette moved to ../groupColors (the service needs it too); re-exported so imports stay the same
import { CM_GROUP_PALETTE, cmGroupColor } from '../groupColors'
export { CM_GROUP_PALETTE, CmGroupPaletteColor, cmGroupColor } from '../groupColors'

@Component({
    selector: 'group-editor',
    template: require('./groupEditor.component.html'),
    // the same close button as the host editor (see .modal-close in hostEditor.component.scss)
    styles: [`
        .modal-close { margin-left: auto; padding: 4px 8px; line-height: 1; font-size: 1.15rem; color: color-mix(in srgb, var(--bs-body-color) 80%, transparent); background: transparent; border: 1px solid transparent; }
        .modal-close:hover, .modal-close:focus-visible { color: var(--bs-body-color); background: color-mix(in srgb, var(--bs-body-color) 10%, transparent); }
        .form-control, .form-select { border: 1px solid color-mix(in srgb, var(--bs-body-color) 28%, transparent); background-color: color-mix(in srgb, var(--bs-body-color) 4%, var(--bs-body-bg)); color: var(--bs-body-color); }
        .form-control:focus, .form-select:focus { border-color: var(--bs-primary); box-shadow: 0 0 0 0.2rem rgba(var(--bs-primary-rgb), 0.15); }
        .form-control::placeholder { color: color-mix(in srgb, var(--bs-body-color) 55%, transparent); }
        :host { display: block; border-radius: var(--bs-modal-border-radius, 0.5rem); box-shadow: 0 0 48px -10px color-mix(in srgb, var(--dialog-glow, var(--bs-primary)) 45%, transparent), 0 24px 60px -28px color-mix(in srgb, var(--dialog-glow, var(--bs-primary)) 60%, transparent); transition: box-shadow 0.25s ease; }
    `],
})
export class GroupEditorComponent implements OnInit {
    /** The dialog glows in the picked group color (accent color when none) */
    @HostBinding('style.--dialog-glow') get dialogGlow (): string | null {
        return cmGroupColor(this.group.color)
    }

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
