import { Component, OnInit, AfterViewInit, Injector, ViewChild, ElementRef, NgZone, HostListener } from '@angular/core'
import { NgbDropdown, NgbModal } from '@ng-bootstrap/ng-bootstrap'
import { AppService, BaseTabComponent, HotkeysService, MessageBoxOptions, PlatformService } from 'tabby-core'
import { ConnectionManagerService } from '../services/connectionManager.service'
import { HostGroup, ManagedHost, normalizeTags } from '../api'
import { buildSshCommand, hostsLosingJumpHost } from '../jumpChain'
import { neighbourId } from '../reorder'
import { hostMatchesQuery, mergeHostTags } from '../search'
import { HostEditorComponent } from './hostEditor.component'
import { GroupEditorComponent, CM_GROUP_PALETTE, CmGroupPaletteColor, cmGroupColor } from './groupEditor.component'
import { MultiExecTabComponent } from './multiExecTab.component'

type SortMode = 'default' | 'name' | 'lastConnected'
type ViewMode = 'grid' | 'list' | 'compact'
interface SearchSuggestion { label: string; hint: string; icon: string; section: string; kind?: 'command' | 'value' }

declare const __non_webpack_require__: NodeRequire

// Tabby hotkeys that keep working while the Home search field has focus
const HOME_SEARCH_TAB_ACTIONS: Record<string, string> = {
    'next-tab': 'nextTab',
    'previous-tab': 'previousTab',
    'next-mru-tab': 'nextMRUTab',
    'previous-mru-tab': 'previousMRUTab',
    'toggle-last-tab': 'toggleLastTab',
    'reopen-tab': 'reopenLastTab',
}

// Compact card width: shared across Home instances; reset only when the plugin runtime restarts.
const homeCompactSizing: { width: number, canvas: HTMLCanvasElement | null, measurements: Map<string, number> } = {
    width: 0,
    canvas: null,
    measurements: new Map(),
}

/**
 * Single selection model shared by checkboxes, Cmd/Ctrl+Click, Shift+Click,
 * the context menu, Connect, bulk Edit and MultiExec.
 */
class HostSelectionStore {
    readonly selectedHostIds = new Set<string>()
    activeHostId: string | null = null
    lastSelectedHostId: string | null = null

    clear (): void {
        this.selectedHostIds.clear()
        this.activeHostId = null
        this.lastSelectedHostId = null
    }

    selectOnly (hostId: string): void {
        this.selectedHostIds.clear()
        this.selectedHostIds.add(hostId)
        this.activeHostId = hostId
        this.lastSelectedHostId = hostId
    }

    toggle (hostId: string): void {
        if (this.selectedHostIds.has(hostId)) {
            this.selectedHostIds.delete(hostId)
            if (this.activeHostId === hostId) this.activeHostId = null
        } else {
            this.selectedHostIds.add(hostId)
        }
    }

    select (ids: string[], additive = false): void {
        if (!additive) this.selectedHostIds.clear()
        ids.forEach(id => this.selectedHostIds.add(id))
    }

    prune (existingIds: Set<string>): void {
        for (const id of [...this.selectedHostIds]) {
            if (!existingIds.has(id)) this.selectedHostIds.delete(id)
        }
        if (this.activeHostId && !existingIds.has(this.activeHostId)) this.activeHostId = null
        if (this.lastSelectedHostId && !existingIds.has(this.lastSelectedHostId)) this.lastSelectedHostId = null
    }
}

@Component({
    selector: 'connection-panel',
    template: require('./connectionPanel.component.html'),
    styles: [require('./connectionPanel.component.scss')],
})
export class ConnectionPanelComponent extends BaseTabComponent implements OnInit, AfterViewInit {
    @ViewChild('searchInput') searchInput: ElementRef<HTMLInputElement>
    @ViewChild('multiExecInput') multiExecInput: ElementRef<HTMLInputElement>

    searchQuery = ''
    groups: HostGroup[] = []
    hosts: ManagedHost[] = []
    viewMode: ViewMode
    selectedGroup: HostGroup | null = null

    // ─── Keyboard nav ──────────────────────────────────────────────────────────
    selectedSearchIndex = -1

    // ─── Search suggestions ────────────────────────────────────────────────────
    readonly searchSuggestions: SearchSuggestion[] = [
        { label: 'type:ssh',    hint: 'SSH connections',    icon: 'fas fa-terminal',       section: 'Filters' },
        { label: 'type:telnet', hint: 'Telnet connections', icon: 'fas fa-network-wired',  section: 'Filters' },
        { label: 'type:serial', hint: 'Serial connections', icon: 'fas fa-plug',           section: 'Filters' },
        { label: 'name:',       hint: 'Filter by name',     icon: 'fas fa-id-badge',       section: 'Filters' },
        { label: 'user:',       hint: 'Filter by username', icon: 'fas fa-user',           section: 'Filters' },
        { label: 'tag:',        hint: 'Filter by tag',      icon: 'fas fa-tag',            section: 'Filters' },
        { label: 'group:',      hint: 'Filter by group',    icon: 'fas fa-folder',         section: 'Filters' },
        { label: '&&',          hint: 'Match ALL terms',    icon: 'fas fa-check-double',   section: 'Operators' },
        { label: '||',          hint: 'Match ANY term',     icon: 'fas fa-code-branch',    section: 'Operators' },
    ]
    showSuggestions = false
    suggestionIndex = 0
    /** an item was picked with the arrow keys (then Enter applies a value instead of connecting) */
    private suggestionNavigated = false

    // ─── Sort ──────────────────────────────────────────────────────────────────
    sortMode: SortMode = this.loadSortMode()

    // ─── Connection status ─────────────────────────────────────────────────────
    hostStatuses: Record<string, 'online' | 'offline' | 'checking' | 'unknown'> = {}
    isCheckingStatus = false

    // ─── Selection mode ────────────────────────────────────────────────────────
    private selection = new HostSelectionStore()
    selectionMode = false
    selectedHostIds = this.selection.selectedHostIds
    private contextMenuEl: HTMLElement | null = null
    private blankAreaMouseDown: boolean

    // ─── MultiExec ─────────────────────────────────────────────────────────────
    multiExecMode = false
    multiExecCommand = ''
    multiExecTargetIds = new Set<string>()

    // ─── Drag & drop ───────────────────────────────────────────────────────────
    draggedHost: ManagedHost | null = null
    /** Group being dragged to a new place among the groups */
    draggedGroup: HostGroup | null = null
    dragOverHostId: string | null = null
    dragOverGroupId: string | null = null

    // ─── Recent / submenus ─────────────────────────────────────────────────────
    recentExpanded = false
    private openGroupMenu: NgbDropdown | null = null
    submenuKey: string | null = null

    // ─── Home search focus / tab hotkeys ───────────────────────────────────────
    private hotkeys: HotkeysService
    private platform: PlatformService
    private homeSearchKeyEvent: KeyboardEvent | null = null
    private homeSearchCommandHandled = false
    private homeSearchFocusTimer: ReturnType<typeof setTimeout> | undefined
    private homePanelDisposed = false

    constructor (
        private injector: Injector,
        public manager: ConnectionManagerService,
        private ngbModal: NgbModal,
        private zone: NgZone,
        private app: AppService,
    ) {
        super(injector)
        this.hotkeys = injector.get(HotkeysService)
        this.platform = injector.get(PlatformService)
        this.viewMode = this.loadViewMode()
        this.title = 'Tabby Home'
        this.icon = 'fas fa-server'
    }

    private get panelElement (): HTMLElement | null {
        try {
            return this.injector.get(ElementRef).nativeElement as HTMLElement
        } catch {
            return null
        }
    }

    get activeHostId (): string | null {
        return this.selection.activeHostId
    }

    set activeHostId (value: string | null) {
        this.selection.activeHostId = value
    }

    get lastSelectedHostId (): string | null {
        return this.selection.lastSelectedHostId
    }

    set lastSelectedHostId (value: string | null) {
        this.selection.lastSelectedHostId = value
    }

    ngOnInit (): void {
        this.refresh()
        // Tabby ignores hotkeys while a text input is focused, so tab navigation
        // (Ctrl+Tab, Ctrl+Shift+Tab, tab-N, new/close tab) is handled here for the search field.
        const navigationSub = this.hotkeys.unfilteredHotkey$.subscribe(hotkey => {
            const search = this.searchInput?.nativeElement
            if (!this.isHomeSearchFocused(search)) return
            const action = HOME_SEARCH_TAB_ACTIONS[hotkey]
            const numbered = /^tab-([1-9][0-9]*)$/.exec(hotkey)
            if (!action && !numbered && hotkey !== 'new-tab' && hotkey !== 'close-tab') return
            if (this.homeSearchKeyEvent) {
                this.homeSearchCommandHandled = true
                this.homeSearchKeyEvent.preventDefault()
            }
            // Leave focus intact until all normal (filtered) subscribers have run.
            Promise.resolve().then(() => {
                if (!this.isHomeSearchFocused(search)) return
                if (hotkey === 'close-tab') {
                    this.app.closeTab(this, true)
                } else if (hotkey === 'new-tab') {
                    this.openNewTerminalTab()
                } else if (action && typeof this.app[action] === 'function') {
                    this.app[action]()
                } else if (numbered) {
                    const tab = this.app.tabs[Number(numbered[1]) - 1]
                    if (tab) this.app.selectTab(tab)
                }
            })
        })
        const focusSub = this.focused$.subscribe(() => {
            this.refresh()
            this.scheduleHomeSearchFocus()
        })
        this.destroyed$.subscribe(() => {
            this.homePanelDisposed = true
            clearTimeout(this.homeSearchFocusTimer)
            navigationSub.unsubscribe()
            focusSub.unsubscribe()
        })
    }

    ngAfterViewInit (): void {
        // Initial activation can precede ngOnInit's focused$ subscription.
        // ViewChild is now available, so seed focus independently of that event.
        this.scheduleHomeSearchFocus()
        // Compact card width depends on the font metrics: re-measure once web fonts are loaded
        if (document.fonts?.ready) {
            document.fonts.ready.then(() => {
                if (!this.homePanelDisposed) this.zone.run(() => this.updateCompactCardWidth())
            })
        }
    }

    private isHomeSearchFocused (search: HTMLInputElement | undefined): boolean {
        return this.app.activeTab === this && !!search && document.activeElement === search && !document.querySelector('.modal.show')
    }

    private openNewTerminalTab (): void {
        try {
            // Same service as Tabby's built-in new-tab handler; tabby-local is loaded at runtime by Tabby
            this.injector.get(__non_webpack_require__('tabby-local').TerminalService).openTab()
        } catch (e) {
            console.error('[ConnectionManager] Could not open a new terminal tab', e)
        }
    }

    private scheduleHomeSearchFocus (): void {
        clearTimeout(this.homeSearchFocusTimer)
        this.homeSearchFocusTimer = setTimeout(() => {
            if (!this.homePanelDisposed) this.updateCompactCardWidth()
            if (this.homePanelDisposed || this.app.activeTab !== this || document.querySelector('.modal.show')) return
            this.searchInput?.nativeElement?.focus()
        }, 50)
    }

    refresh (): void {
        this.groups = this.manager.getGroups()
        this.hosts = this.manager.getHosts()
        // Drop state that points to hosts which no longer exist
        const existingIds = new Set(this.hosts.map(h => h.id))
        this.hostStatuses = Object.fromEntries(Object.entries(this.hostStatuses).filter(([id]) => existingIds.has(id)))
        for (const id of [...this.multiExecTargetIds]) {
            if (!existingIds.has(id)) this.multiExecTargetIds.delete(id)
        }
        if (this.selectedGroup) {
            this.selectedGroup = this.groups.find(g => g.id === this.selectedGroup!.id) ?? null
        }
        if (this.searchQuery && this.selectedSearchIndex >= this.searchResults.length) this.selectedSearchIndex = -1
        this.reconcileSelection()
        this.updateCompactCardWidth()
    }

    // ─── Navigation ────────────────────────────────────────────────────────────

    openGroup (group: HostGroup): void {
        this.selectedGroup = group
        this.searchQuery = ''
        this.selectedSearchIndex = -1
        this.hideContextMenu()
    }

    backToRoot (): void {
        this.selectedGroup = null
        this.searchQuery = ''
        this.selectedSearchIndex = -1
        this.hideContextMenu()
    }

    /**
     * Listens on the document: after a click on a card or empty space the focus is on <body>,
     * so a host-only listener would never see Esc / Ctrl+A / Enter / Delete / Backspace.
     * Only handles keys while Home is the visible tab, no dialog is open and the key was pressed
     * inside the panel or with nothing focused.
     */
    @HostListener('document:keydown', ['$event'])
    onKeyDown (event: KeyboardEvent): void {
        if (event.defaultPrevented) return
        const isActiveTab = this.app.activeTab === this || this.hasFocus
        if (!isActiveTab || document.querySelector('.modal.show')) return
        const target = event.target as Node | null
        const hostEl = this.panelElement
        if (target && target !== document.body && !(hostEl && hostEl.contains(target))) return
        const active = document.activeElement as HTMLElement
        const isTextInput = active?.tagName === 'INPUT' || active?.tagName === 'TEXTAREA' || active?.isContentEditable

        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a' && !isTextInput) {
            event.preventDefault()
            this.selectAll()
            return
        }
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
            const searchEl = this.searchInput && this.searchInput.nativeElement
            if (searchEl) {
                event.preventDefault()
                searchEl.focus()
                searchEl.select()
                return
            }
        }
        if (event.key === 'Escape') {
            if (this.contextMenuEl) {
                event.preventDefault()
                this.hideContextMenu()
                return
            }
            if (this.selectedHostIds.size > 0 && !isTextInput) {
                event.preventDefault()
                this.deselectAll()
                return
            }
        }
        if ((event.key === 'Delete' || event.key === 'Backspace') && this.selectedHostIds.size > 0 && !isTextInput) {
            if (event.key === 'Delete') {
                event.preventDefault()
                this.deleteSelected()
                return
            }
        }
        if (event.key === 'Enter' && this.selectedHostIds.size > 0 && !isTextInput) {
            event.preventDefault()
            this.connectSelected(false)
            return
        }
        if (event.key === 'Backspace' && this.selectedGroup && !this.searchQuery) {
            // the empty Home search box counts as "nothing focused": Home focuses it on its own
            const inEmptySearch = active === this.searchInput?.nativeElement
            if ((active?.tagName === 'INPUT' || active?.tagName === 'TEXTAREA') && !inEmptySearch) return
            event.preventDefault()
            this.backToRoot()
        }
    }

    @HostListener('mouseup', ['$event'])
    onMouseUp (event: MouseEvent): void {
        if (event.button === 3 && this.selectedGroup) {
            event.preventDefault()
            this.backToRoot()
        }
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick (event: MouseEvent): void {
        if (this.contextMenuEl && !this.contextMenuEl?.contains(event.target as Node)) {
            this.hideContextMenu()
        }
    }

    // ─── Search keyboard nav ───────────────────────────────────────────────────

    onSearchKeyDown (event: KeyboardEvent): void {
        // Recognize configured commands before the input's default action.
        // HotkeysService deduplicates the same event when it reaches document.
        this.homeSearchKeyEvent = event
        this.homeSearchCommandHandled = false
        try {
            this.hotkeys.pushKeyEvent('keydown', event)
        } finally {
            this.homeSearchKeyEvent = null
        }
        if (this.homeSearchCommandHandled) return
        if (event.key === 'Tab' && (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)) return

        const suggestions = this.showSuggestions ? this.visibleSuggestions : []
        if (suggestions.length) {
            if (event.key === 'ArrowDown') {
                event.preventDefault()
                this.suggestionIndex = (this.suggestionIndex + 1) % suggestions.length
                this.suggestionNavigated = true
                return
            }
            if (event.key === 'ArrowUp') {
                event.preventDefault()
                this.suggestionIndex = (this.suggestionIndex - 1 + suggestions.length) % suggestions.length
                this.suggestionNavigated = true
                return
            }
            // Commands are always applied; for values (tag:, group:…) Enter still connects to the
            // first result unless a value was picked with the arrows — Tab always applies
            const applies = event.key === 'Tab' || (event.key === 'Enter' && (suggestions[0].kind === 'command' || this.suggestionNavigated))
            if (applies) {
                event.preventDefault()
                this.applySuggestion(suggestions[Math.min(this.suggestionIndex, suggestions.length - 1)])
                return
            }
            if (event.key === 'Escape') {
                event.preventDefault()
                this.showSuggestions = false
                return
            }
        }

        if (!this.searchQuery) return
        const results = this.searchResults
        if (event.key === 'ArrowDown') {
            event.preventDefault()
            this.selectedSearchIndex = Math.min(this.selectedSearchIndex + 1, results.length - 1)
        } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            this.selectedSearchIndex = Math.max(this.selectedSearchIndex - 1, 0)
        } else if (event.key === 'Enter') {
            event.preventDefault()
            const idx = this.selectedSearchIndex >= 0 ? this.selectedSearchIndex : 0
            const host = results[idx]
            if (host) this.connect(host)
        } else if (!['Shift', 'Tab'].includes(event.key)) {
            this.selectedSearchIndex = -1
        }
    }

    onSearchInput (): void {
        // any text change (typing, paste, cut, word delete) invalidates the keyboard selection
        this.selectedSearchIndex = -1
        this.dropCommandSlash()
        this.updateSuggestions()
    }

    /**
     * "/tag:" typed by hand (instead of picking the command from the list) becomes "tag:",
     * so it works as a filter and the value suggestions open right away.
     */
    private dropCommandSlash (): void {
        const q = this.searchQuery || ''
        const opIdx = Math.max(q.lastIndexOf('&&'), q.lastIndexOf('||'))
        let start = opIdx >= 0 ? opIdx + 2 : 0
        while (start < q.length && q[start] === ' ') start++
        if (!/^\/(tag|group|user|type|name):/i.test(q.slice(start))) return
        this.searchQuery = q.slice(0, start) + q.slice(start + 1)
        setTimeout(() => {
            const input = this.searchInput?.nativeElement
            if (input && document.activeElement === input) input.setSelectionRange(input.value.length, input.value.length)
        }, 0)
    }

    private updateSuggestions (): void {
        this.suggestionIndex = 0
        this.suggestionNavigated = false
        this.showSuggestions = this.visibleSuggestions.length > 0
    }

    /**
     * What the user is typing at the end of the query (the part after the last && / ||):
     * "/ta" → a command, "tag:pr" → a value of a filter.
     */
    private get suggestionContext (): { kind: 'command', start: number, filter: string } | { kind: 'value', start: number, prefix: string, value: string } | null {
        const q = this.searchQuery || ''
        const opIdx = Math.max(q.lastIndexOf('&&'), q.lastIndexOf('||'))
        let start = opIdx >= 0 ? opIdx + 2 : 0
        while (start < q.length && q[start] === ' ') start++
        const segment = q.slice(start)
        const valueMatch = /^(tag|group|user|type):(.*)$/i.exec(segment)
        if (valueMatch) {
            return { kind: 'value', start, prefix: valueMatch[1].toLowerCase(), value: valueMatch[2] }
        }
        const slash = segment.lastIndexOf('/')
        if (slash >= 0 && /^[a-z&|:]*$/i.test(segment.slice(slash + 1))) {
            return { kind: 'command', start: start + slash, filter: segment.slice(slash + 1).toLowerCase() }
        }
        return null
    }

    get visibleSuggestions (): SearchSuggestion[] {
        const ctx = this.suggestionContext
        if (!ctx) return []
        if (ctx.kind === 'command') {
            return this.searchSuggestions
                .filter(s => !ctx.filter || s.label.toLowerCase().includes(ctx.filter))
                .map(s => ({ ...s, kind: 'command' as const }))
        }
        const typed = ctx.value.trim().toLowerCase()
        const counts = new Map<string, number>()
        const add = (value: string | null | undefined) => {
            const v = (value ?? '').trim()
            if (v) counts.set(v, (counts.get(v) ?? 0) + 1)
        }
        for (const host of this.hosts) {
            if (ctx.prefix === 'tag') this.getHostTags(host).forEach(add)
            else if (ctx.prefix === 'group') add(this.getHostGroup(host)?.name)
            else if (ctx.prefix === 'user') add(host.username)
            else if (ctx.prefix === 'type') add(host.type)
        }
        if (ctx.prefix === 'group') {
            for (const g of this.groups) if (!counts.has(g.name)) counts.set(g.name, 0)
        }
        const section = { tag: 'Tags', group: 'Groups', user: 'Users', type: 'Types' }[ctx.prefix]
        const icon = { tag: 'fas fa-tag', group: 'fas fa-folder', user: 'fas fa-user', type: 'fas fa-plug' }[ctx.prefix]
        return [...counts.entries()]
            .filter(([v]) => v.toLowerCase().includes(typed) && v.toLowerCase() !== typed)
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .slice(0, 12)
            .map(([v, n]) => ({ label: v, hint: `${n} host${n === 1 ? '' : 's'}`, icon, section, kind: 'value' as const }))
    }

    get suggestionsTitle (): string {
        const first = this.visibleSuggestions[0]
        return first?.kind === 'value' ? `${first.section} — Tab to insert` : 'Filter & operator shortcuts'
    }

    onSearchBlur (): void {
        // close only if the focus really left the search box (a click on a suggestion brings it back)
        setTimeout(() => {
            if (document.activeElement !== this.searchInput?.nativeElement) this.showSuggestions = false
        }, 150)
    }

    applySuggestion (s: SearchSuggestion): void {
        const ctx = this.suggestionContext
        const q = this.searchQuery || ''
        if (s.kind === 'value' && ctx?.kind === 'value') {
            this.searchQuery = q.slice(0, ctx.start + ctx.prefix.length + 1) + s.label
        } else {
            const start = ctx?.kind === 'command' ? ctx.start : Math.max(0, q.length - 1)
            const before = q.slice(0, start)
            const label = s.label === '&&' || s.label === '||' ? `${before.trim() ? ' ' : ''}${s.label} ` : s.label
            this.searchQuery = before + label
        }
        this.selectedSearchIndex = -1
        // after "tag:" the list of tags shows up right away
        this.updateSuggestions()
        setTimeout(() => {
            const input = this.searchInput?.nativeElement
            if (!input) return
            input.focus()
            input.setSelectionRange(input.value.length, input.value.length)
        }, 0)
    }

    selectSearchResult (index: number): void {
        this.selectedSearchIndex = index
    }

    clearSearch (): void {
        this.searchQuery = ''
        this.selectedSearchIndex = -1
    }

    // ─── Sort ──────────────────────────────────────────────────────────────────

    cycleSortMode (): void {
        const modes: SortMode[] = ['default', 'name', 'lastConnected']
        const idx = modes.indexOf(this.sortMode)
        this.sortMode = modes[(idx + 1) % modes.length]
        this.saveSortMode()
    }

    private loadSortMode (): SortMode {
        try {
            const saved = (this.manager as any).config.store.connectionManager.sortMode
            if (['default', 'name', 'lastConnected'].includes(saved)) return saved
        } catch { }
        return 'lastConnected'
    }

    private saveSortMode (): void {
        try {
            (this.manager as any).config.store.connectionManager.sortMode = this.sortMode
            ;(this.manager as any).config.save()
        } catch { }
    }

    // ─── View mode ─────────────────────────────────────────────────────────────

    get compactCardWidth (): number {
        return homeCompactSizing.width || 180
    }

    /**
     * Compact cards share one width, wide enough for the longest host/group name and
     * description (measured with a canvas in the search field's font). The width only grows.
     */
    updateCompactCardWidth (): void {
        const search = this.searchInput?.nativeElement
        if (!search || !search.isConnected) return
        const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
        const family = getComputedStyle(search).fontFamily
        if (!homeCompactSizing.canvas) homeCompactSizing.canvas = document.createElement('canvas')
        const context = homeCompactSizing.canvas.getContext('2d')
        if (!context) return
        const measure = (text: unknown, size: number, weight: number): number => {
            const font = weight + ' ' + size + 'px ' + family
            const value = String(text == null ? '' : text)
            const key = font + '\n' + value
            if (!homeCompactSizing.measurements.has(key)) {
                context.font = font
                homeCompactSizing.measurements.set(key, context.measureText(value).width)
            }
            return homeCompactSizing.measurements.get(key)!
        }
        // Horizontal padding/borders (26), icon + gap, and menu clearance (30).
        const titlePadding = 26 + rootSize * 1.25 + 8 + 30
        let required = homeCompactSizing.width
        for (const host of this.hosts) {
            const groupDot = this.getHostGroupColor(host) ? 14 : 0
            required = Math.max(required,
                measure(host.name, rootSize, 600) + titlePadding + groupDot,
                measure(this.getHostDescription(host), rootSize * 0.85, 400) + 26)
        }
        for (const group of this.groups) {
            required = Math.max(required,
                measure(group.name, rootSize, 600) + titlePadding,
                measure(this.hostCountInGroup(group.id) + ' hosts', rootSize * 0.85, 400) + 26)
        }
        // Keep the session high-water mark even after renaming/deleting a host.
        homeCompactSizing.width = Math.max(homeCompactSizing.width, Math.ceil(required) + (required > homeCompactSizing.width ? 2 : 0))
    }

    private loadViewMode (): ViewMode {
        try {
            const saved = (this.manager as any).config.store.connectionManager.viewMode
            if (['grid', 'list', 'compact'].includes(saved)) return saved
        } catch { }
        return 'grid'
    }

    setViewMode (mode: ViewMode): void {
        if (!['grid', 'list', 'compact'].includes(mode)) return
        this.viewMode = mode
        ;(this.manager as any).config.store.connectionManager.viewMode = mode
        ;(this.manager as any).config.save()
    }

    get sortLabel (): string {
        switch (this.sortMode) {
            case 'name': return 'Sort: Name'
            case 'lastConnected': return 'Sort: Recent first'
            default: return 'Sort: Default'
        }
    }

    get sortIcon (): string {
        switch (this.sortMode) {
            case 'name': return 'fas fa-sort-alpha-down'
            case 'lastConnected': return 'fas fa-clock'
            default: return 'fas fa-sort'
        }
    }

    private sortHosts (hosts: ManagedHost[]): ManagedHost[] {
        if (this.sortMode === 'name') {
            return [...hosts].sort((a, b) => a.name.localeCompare(b.name))
        }
        if (this.sortMode === 'lastConnected') {
            return [...hosts].sort((a, b) => (b.lastConnected ?? 0) - (a.lastConnected ?? 0))
        }
        return hosts
    }

    // ─── Filtered + sorted data ────────────────────────────────────────────────

    get visibleGroups (): HostGroup[] {
        if (!this.searchQuery) return this.groups
        return this.groups.filter(g =>
            g.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            this.hostsInGroup(g.id).length > 0
        )
    }

    getHostGroup (host: ManagedHost): HostGroup | null {
        if (!host.groupId) return null
        return this.groups.find(g => g.id === host.groupId) ?? null
    }

    openGroupFromSearch (host: ManagedHost, event: Event): void {
        event.stopPropagation()
        const group = this.getHostGroup(host)
        if (group) {
            this.searchQuery = ''
            this.selectedSearchIndex = -1
            this.selectedGroup = group
        }
    }

    get searchResults (): ManagedHost[] {
        if (!this.searchQuery) return []
        const pool = this.selectedGroup
            ? this.hosts.filter(h => h.groupId === this.selectedGroup!.id)
            : this.hosts
        return pool.filter(h => this.matchesSearch(h))
    }

    get recentHosts (): ManagedHost[] {
        return this.hosts
            .filter(h => h.lastConnected)
            .sort((a, b) => (b.lastConnected ?? 0) - (a.lastConnected ?? 0))
            .slice(0, 10)
    }

    get rootHosts (): ManagedHost[] {
        const groupIds = new Set(this.groups.map(g => g.id))
        return this.sortHosts(
            this.hosts.filter(h => {
                const gid = h.groupId
                return (gid == null || gid === 'null' || gid === '' || !groupIds.has(gid)) && this.matchesSearch(h)
            })
        )
    }

    get groupHosts (): ManagedHost[] {
        if (!this.selectedGroup) return []
        return this.sortHosts(this.hostsInGroup(this.selectedGroup.id))
    }

    hostsInGroup (groupId: string): ManagedHost[] {
        return this.hosts.filter(h => h.groupId === groupId && this.matchesSearch(h))
    }

    hostCountInGroup (groupId: string): number {
        return this.hosts.filter(h => h.groupId === groupId).length
    }

    /** Own tags of the host + tags of its group, without duplicates */
    getHostTags (host: ManagedHost, group: HostGroup | null | undefined = this.getHostGroup(host)): string[] {
        return mergeHostTags(host, group)
    }

    /** Values of the tag: filters in the current query (to highlight matching chips) */
    private get searchedTags (): string[] {
        const q = (this.searchQuery || '').toLowerCase()
        const out: string[] = []
        const re = /(?:^|&&|\|\||\s)\s*tag:([^\s&|]+)/g
        let m: RegExpExecArray | null
        while ((m = re.exec(q))) out.push(m[1])
        return out
    }

    /** Chips shown on cards and list rows: own tags first, then the ones from the group */
    getHostTagChips (host: ManagedHost): { tag: string, fromGroup: boolean, group: string, match: boolean }[] {
        const group = this.getHostGroup(host)
        const own = normalizeTags(host.tags)
        const ownKeys = new Set(own.map(t => t.toLowerCase()))
        const fromGroup = normalizeTags(group?.tags).filter(t => !ownKeys.has(t.toLowerCase()))
        const searched = this.searchedTags
        const chip = (tag: string, isGroup: boolean) => ({
            tag,
            fromGroup: isGroup,
            group: group?.name ?? '',
            match: searched.some(s => tag.toLowerCase().includes(s)),
        })
        return [...own.map(t => chip(t, false)), ...fromGroup.map(t => chip(t, true))]
    }

    getGroupTags (group: HostGroup): string[] {
        return normalizeTags(group.tags)
    }

    private matchesSearch (host: ManagedHost): boolean {
        if (!this.searchQuery) return true
        return hostMatchesQuery(host, this.groups.find(g => g.id === host.groupId), this.searchQuery)
    }

    // ─── Connection status ─────────────────────────────────────────────────────

    async checkAllStatuses (): Promise<void> {
        if (this.isCheckingStatus) return
        this.isCheckingStatus = true
        const hostsToCheck = this.hosts.filter(h => h.host && h.type !== 'serial')
        const initial: Record<string, 'checking'> = {}
        for (const h of hostsToCheck) initial[h.id] = 'checking'
        this.hostStatuses = { ...this.hostStatuses, ...initial }

        await Promise.all(hostsToCheck.map(async host => {
            const status = await this.manager.checkHostStatus(host)
            this.zone.run(() => {
                this.hostStatuses = { ...this.hostStatuses, [host.id]: status }
            })
        }))
        this.zone.run(() => { this.isCheckingStatus = false })
    }

    getHostStatus (host: ManagedHost): string {
        return this.hostStatuses[host.id] ?? 'unknown'
    }

    // ─── Drag & drop ───────────────────────────────────────────────────────────

    onDragStart (host: ManagedHost, event: DragEvent): void {
        this.draggedHost = host
        event.dataTransfer?.setData('text/plain', host.id)
    }

    onDragEnd (event?: DragEvent): void {
        const host = this.draggedHost
        this.draggedHost = null
        this.dragOverHostId = null
        this.dragOverGroupId = null

        if (!host || !event) return
        const target = document.elementFromPoint(event.clientX, event.clientY) as HTMLElement | null
        if (!target) return
        const tabHeader = target.closest('tab-header')
        if (!tabHeader) return
        const nameEl = tabHeader.querySelector('.cdk-drag.name')
        if (!nameEl) return
        const tabTitle = nameEl.textContent?.trim()
        const instance = MultiExecTabComponent.instances.find(i => i.title === tabTitle)
        if (!instance) return
        this.zone.run(() => instance.addHost(host))
    }

    onDragOverHost (event: DragEvent, hostId: string): void {
        if (!this.draggedHost) return
        event.preventDefault()
        this.dragOverHostId = hostId
        this.dragOverGroupId = null
    }

    onDropOnHost (targetHost: ManagedHost): void {
        if (!this.draggedHost || this.draggedHost.id === targetHost.id) {
            this.onDragEnd()
            return
        }
        if (this.draggedHost.groupId === targetHost.groupId) {
            // Same group: reorder
            this.manager.reorderHost(this.draggedHost.id, targetHost.id)
        } else {
            // Different group: move to target's group
            this.manager.updateHost(this.draggedHost.id, { groupId: targetHost.groupId })
        }
        this.onDragEnd()
        this.refresh()
    }

    onDragOverGroup (event: DragEvent, groupId: string): void {
        if (!this.draggedHost && !this.draggedGroup) return
        if (this.draggedGroup?.id === groupId) return
        event.preventDefault()
        this.dragOverGroupId = groupId
        this.dragOverHostId = null
    }

    onDropOnGroup (group: HostGroup): void {
        if (this.draggedGroup) {
            this.manager.reorderGroup(this.draggedGroup.id, group.id)
            this.onGroupDragEnd()
            this.refresh()
            return
        }
        if (!this.draggedHost) return
        this.manager.updateHost(this.draggedHost.id, { groupId: group.id })
        this.onDragEnd()
        this.refresh()
    }

    onGroupDragStart (group: HostGroup, event: DragEvent): void {
        this.draggedHost = null
        this.draggedGroup = group
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'move'
            // Not text/plain: a MultiExec tab reads that as a host id
            event.dataTransfer.setData('application/x-cm-group', group.id)
        }
    }

    onGroupDragEnd (): void {
        this.draggedGroup = null
        this.dragOverGroupId = null
    }

    /** Is there a visible group above (-1) / below (1) to swap places with */
    canMoveGroup (group: HostGroup, direction: -1 | 1): boolean {
        return neighbourId(this.visibleGroups, group.id, direction) !== null
    }

    /** Move up / Move down from the group menu */
    moveGroup (group: HostGroup, direction: -1 | 1, event?: Event): void {
        event?.stopPropagation()
        const targetId = neighbourId(this.visibleGroups, group.id, direction)
        if (!targetId) return
        this.manager.reorderGroup(group.id, targetId)
        this.refresh()
    }

    onDragLeave (): void {
        this.dragOverHostId = null
        this.dragOverGroupId = null
    }

    // ─── Move to (меню "⋮") ─────────────────────────────────────────────────────

    toggleSubmenu (key: string, event?: Event): void {
        event?.stopPropagation()
        this.submenuKey = this.submenuKey === key ? null : key
    }

    get groupsByName (): HostGroup[] {
        return [...this.groups].sort((a, b) => a.name.localeCompare(b.name))
    }

    /** Hosts a "⋮" action applies to: the whole selection if the host is part of it, else just the host */
    getMoveScope (host: ManagedHost): ManagedHost[] {
        return this.selectedHostIds.has(host.id) && this.selectedHostIds.size > 1 ? this.selectedHosts : [host]
    }

    isMoveTargetCurrent (host: ManagedHost, groupId: string | null): boolean {
        return this.getMoveScope(host).every(h => (h.groupId || null) === groupId)
    }

    canMoveToNoGroup (host: ManagedHost): boolean {
        const groupIds = new Set(this.groups.map(g => g.id))
        return this.getMoveScope(host).some(h => !!h.groupId && groupIds.has(h.groupId))
    }

    // ─── Цвет группы ───────────────────────────────────────────────────────────

    get groupPalette (): CmGroupPaletteColor[] {
        return CM_GROUP_PALETTE
    }

    getGroupColor (group: HostGroup | null | undefined): string | null {
        return group ? cmGroupColor(group.color) : null
    }

    getHostGroupColor (host: ManagedHost): string | null {
        return this.getGroupColor(this.getHostGroup(host))
    }

    setGroupColor (group: HostGroup, key: string, event?: Event): void {
        event?.stopPropagation()
        this.manager.updateGroup(group.id, { color: key })
        this.refresh()
    }

    moveToGroup (host: ManagedHost, groupId: string | null, event?: Event): void {
        event?.stopPropagation()
        // тот же перенос, что при drag & drop на группу
        for (const h of this.getMoveScope(host)) {
            if ((h.groupId || null) !== groupId) this.manager.updateHost(h.id, { groupId })
        }
        this.submenuKey = null
        this.deselectAll()
        this.refresh()
    }

    // ─── Host actions ──────────────────────────────────────────────────────────

    async connect (host: ManagedHost): Promise<void> {
        await this.manager.connect(host)
    }

    async connectAllInGroup (group: HostGroup, event: Event): Promise<void> {
        event.stopPropagation()
        const hosts = this.hosts.filter(h => h.groupId === group.id)
        for (const host of hosts) await this.manager.connect(host)
    }

    async connectAllInGroupSplit (group: HostGroup, event: Event): Promise<void> {
        event.stopPropagation()
        const hosts = this.hosts.filter(h => h.groupId === group.id)
        await this.manager.connectAllSplit(hosts)
    }


    async connectGroupHosts (): Promise<void> {
        for (const host of this.currentViewHosts) await this.manager.connect(host)
    }

    async connectGroupHostsSplit (): Promise<void> {
        await this.manager.connectAllSplit(this.currentViewHosts)
    }

    // ─── Selection mode ────────────────────────────────────────────────────────

    toggleSelectionMode (): void {
        if (this.selectedHostIds.size) {
            this.deselectAll()
            return
        }
        this.selectionMode = !this.selectionMode
    }

    toggleHostSelection (host: ManagedHost, event?: MouseEvent): void {
        event?.stopPropagation()
        if (event?.shiftKey) {
            this.selectRangeTo(host.id, event.ctrlKey || event.metaKey)
        } else {
            this.toggleHost(host.id)
            this.lastSelectedHostId = host.id
        }
        this.activeHostId = host.id
        this.syncSelectionMode()
        // галочка всегда отражает общий набор выбранных, а не своё нативное состояние
        const input = event?.target as HTMLInputElement | null
        if (input && input.type === 'checkbox') input.checked = this.isHostSelected(host)
    }

    private isBlankAreaTarget (target: EventTarget | null): boolean {
        return !!target && typeof (target as HTMLElement).closest === 'function' && !(target as HTMLElement).closest('.card, .list-item, button, input, textarea, select, a, label, .header-section, .card-options, .dropdown-menu, .search-suggestions, .multiexec-bar, .selection-count, .modal')
    }

    onBlankAreaMouseDown (event: MouseEvent): void {
        this.blankAreaMouseDown = event.button === 0 && this.isBlankAreaTarget(event.target)
    }

    /** Click on empty space clears the selection (same as the Cancel button) */
    onBlankAreaClick (event: MouseEvent): void {
        const startedOnBlank = this.blankAreaMouseDown
        this.blankAreaMouseDown = false
        if (!startedOnBlank || !this.isBlankAreaTarget(event.target)) return
        if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return
        if (!window.getSelection()?.isCollapsed && window.getSelection()!.toString()) return
        if (!this.selectionMode && !this.selectedHostIds.size) return
        // та же логика, что у кнопки Cancel
        this.toggleSelectionMode()
    }

    onHostClick (host: ManagedHost, event: MouseEvent): void {
        if (event.defaultPrevented) return
        if (event.shiftKey) {
            event.preventDefault()
            this.selectRangeTo(host.id, event.ctrlKey || event.metaKey)
        } else if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            this.toggleHost(host.id)
            this.lastSelectedHostId = host.id
        } else {
            this.selectOnly(host.id)
        }
        this.activeHostId = host.id
        this.syncSelectionMode()
    }

    onSearchResultClick (host: ManagedHost, index: number, event: MouseEvent): void {
        this.selectedSearchIndex = index
        this.onHostClick(host, event)
    }

    onHostDoubleClick (host: ManagedHost, event?: MouseEvent): void {
        event?.preventDefault()
        this.connect(host)
    }

    /** Right click on a group opens the same menu as its ⋮ button */
    onGroupContextMenu (menu: NgbDropdown, event: MouseEvent): void {
        event.preventDefault()
        event.stopPropagation()
        this.hideContextMenu()
        if (this.openGroupMenu && this.openGroupMenu !== menu) this.openGroupMenu.close()
        menu.open()
        this.openGroupMenu = menu
    }

    onHostContextMenu (host: ManagedHost, event: MouseEvent): void {
        event.preventDefault()
        event.stopPropagation()
        this.openGroupMenu?.close()
        if (!this.selectedHostIds.has(host.id)) {
            this.selectOnly(host.id)
        } else {
            this.activeHostId = host.id
            this.lastSelectedHostId = host.id
        }
        this.syncSelectionMode()
        this.showContextMenu(event.clientX, event.clientY, host)
    }

    private toggleHost (hostId: string): void {
        this.selection.toggle(hostId)
    }

    private selectOnly (hostId: string): void {
        this.selection.selectOnly(hostId)
    }

    /** Shift+Click: select from the anchor (last clicked host) to this host in the current view */
    private selectRangeTo (hostId: string, additive = false): void {
        const hosts = this.currentViewHosts
        const anchorId = this.lastSelectedHostId && hosts.some(h => h.id === this.lastSelectedHostId)
            ? this.lastSelectedHostId
            : this.activeHostId
        const anchorIndex = hosts.findIndex(h => h.id === anchorId)
        const targetIndex = hosts.findIndex(h => h.id === hostId)
        if (anchorIndex === -1 || targetIndex === -1) {
            this.selectOnly(hostId)
            return
        }
        if (!additive) this.selectedHostIds.clear()
        const [start, end] = anchorIndex < targetIndex ? [anchorIndex, targetIndex] : [targetIndex, anchorIndex]
        this.selection.select(hosts.slice(start, end + 1).map(h => h.id), true)
        this.lastSelectedHostId = anchorId
    }

    isHostSelected (host: ManagedHost): boolean {
        return this.selectedHostIds.has(host.id)
    }

    isHostActive (host: ManagedHost): boolean {
        return this.activeHostId === host.id
    }

    private get currentViewHosts (): ManagedHost[] {
        if (this.searchQuery) return this.searchResults
        return this.selectedGroup ? this.groupHosts : this.rootHosts
    }

    selectAll (): void {
        this.selection.select(this.currentViewHosts.map(h => h.id), true)
        if (this.currentViewHosts.length) {
            this.activeHostId = this.currentViewHosts[0].id
            this.lastSelectedHostId = this.currentViewHosts[0].id
        }
        this.syncSelectionMode()
    }

    deselectAll (): void {
        this.selection.clear()
        this.syncSelectionMode()
        this.hideContextMenu()
    }

    get selectedHosts (): ManagedHost[] {
        return this.hosts.filter(h => this.selectedHostIds.has(h.id))
    }

    get selectedHostIdsArray (): string[] {
        return [...this.selectedHostIds]
    }

    private syncSelectionMode (): void {
        this.selectionMode = this.selectedHostIds.size > 0
    }

    private reconcileSelection (): void {
        const existingIds = new Set(this.hosts.map(h => h.id))
        this.selection.prune(existingIds)
        this.syncSelectionMode()
    }

    private getSelectionScope (fallbackHost: ManagedHost | null = null): ManagedHost[] {
        if (this.selectedHostIds.size > 1) return this.selectedHosts
        if (fallbackHost) return [fallbackHost]
        return this.selectedHosts
    }

    async connectSelected (clearAfter = true): Promise<void> {
        for (const host of this.selectedHosts) await this.manager.connect(host)
        if (clearAfter) this.deselectAll()
    }

    async splitSelected (): Promise<void> {
        await this.manager.connectAllSplit(this.selectedHosts)
        this.deselectAll()
    }

    openMultiExecView (hosts: ManagedHost[]): void {
        if (hosts.length === 0) return
        this.deselectAll()
        this.multiExecMode = false
        this.multiExecTargetIds.clear()
        this.app.openNewTab({ type: MultiExecTabComponent, inputs: { hosts } })
    }

    // ─── MultiExec ─────────────────────────────────────────────────────────────

    get connectedHosts (): ManagedHost[] {
        const ids = this.manager.connectedTabs
        return this.hosts.filter(h => ids.has(h.id))
    }

    get multiExecTargetHosts (): ManagedHost[] {
        return this.connectedHosts.filter(h => this.multiExecTargetIds.has(h.id))
    }

    toggleMultiExecMode (): void {
        this.multiExecMode = !this.multiExecMode
        if (this.multiExecMode) {
            this.connectedHosts.forEach(h => this.multiExecTargetIds.add(h.id))
            setTimeout(() => this.multiExecInput?.nativeElement?.focus(), 80)
        } else {
            this.multiExecTargetIds.clear()
            this.multiExecCommand = ''
        }
    }

    isMultiExecTarget (host: ManagedHost): boolean {
        return this.multiExecTargetIds.has(host.id)
    }

    toggleMultiExecTarget (host: ManagedHost, event: Event): void {
        event.stopPropagation()
        if (this.multiExecTargetIds.has(host.id)) {
            this.multiExecTargetIds.delete(host.id)
        } else {
            this.multiExecTargetIds.add(host.id)
        }
    }

    selectAllConnected (): void {
        this.connectedHosts.forEach(h => this.multiExecTargetIds.add(h.id))
    }

    deselectAllConnected (): void {
        this.multiExecTargetIds.clear()
    }

    sendMultiExec (): void {
        if (!this.multiExecCommand.trim() || this.multiExecTargetIds.size === 0) return
        this.manager.sendMultiExec(this.multiExecCommand, [...this.multiExecTargetIds])
        this.multiExecCommand = ''
        setTimeout(() => this.multiExecInput?.nativeElement?.focus(), 30)
    }

    onMultiExecKeyDown (event: KeyboardEvent): void {
        if (event.ctrlKey || event.altKey || event.metaKey) {
            this.multiExecInput?.nativeElement?.blur()
            return
        }
        if (event.key === 'Enter') {
            event.preventDefault()
            this.sendMultiExec()
        }
    }

    async addHost (groupId?: string): Promise<void> {
        const modal = this.ngbModal.open(HostEditorComponent, { size: 'lg' })
        modal.componentInstance.host = { type: 'ssh', port: 22, username: 'root', groupId: groupId ?? null }
        try {
            await modal.result
            this.refresh()
        } catch { /* dismissed */ }
    }

    async editHost (host: ManagedHost, event: Pick<Event, 'stopPropagation'>): Promise<void> {
        event.stopPropagation()
        const modal = this.ngbModal.open(HostEditorComponent, { size: 'lg' })
        modal.componentInstance.host = { ...host }
        modal.componentInstance.editMode = true
        try {
            await modal.result
            this.refresh()
        } catch { /* dismissed */ }
    }

    duplicateHost (host: ManagedHost, event?: Event): void {
        event?.stopPropagation()
        this.manager.duplicateHost(host.id)
        this.refresh()
    }

    async deleteHost (host: ManagedHost, event?: Event): Promise<void> {
        event?.stopPropagation()
        event?.preventDefault()
        this.prepareForHostDelete()
        // let the menu close before the blocking confirm() dialog
        await new Promise(resolve => setTimeout(resolve, 0))
        if (!confirm(`Delete "${host.name}"?`)) {
            this.restorePanelFocus()
            return
        }
        await this.manager.deleteHost(host.id)
        this.selectedHostIds.delete(host.id)
        this.prepareForHostDelete()
        this.refresh()
        this.restorePanelFocus()
    }

    duplicateSelected (hosts: ManagedHost[] = this.selectedHosts): void {
        for (const host of hosts) this.manager.duplicateHost(host.id)
        this.hideContextMenu()
        this.refresh()
    }

    async deleteSelected (hosts: ManagedHost[] = this.selectedHosts): Promise<void> {
        if (!hosts.length) return
        const label = hosts.length === 1 ? `"${hosts[0].name}"` : `${hosts.length} selected hosts`
        this.prepareForHostDelete()
        await new Promise(resolve => setTimeout(resolve, 0))
        if (!confirm(`Delete ${label}?`)) {
            this.restorePanelFocus()
            return
        }
        for (const host of hosts) {
            await this.manager.deleteHost(host.id)
            this.selectedHostIds.delete(host.id)
        }
        this.prepareForHostDelete()
        this.refresh()
        this.restorePanelFocus()
    }

    moveSelectedToGroup (hosts: ManagedHost[] = this.selectedHosts): void {
        if (!hosts.length) return
        const groupNames = this.groups.map(g => g.name).join(', ')
        const target = prompt(`Move to group name (empty for root):\n${groupNames}`)
        if (target === null) return
        const group = this.groups.find(g => g.name.toLowerCase() === target.trim().toLowerCase())
        const groupId = target.trim() ? group?.id ?? null : null
        if (target.trim() && !groupId) {
            alert(`Group "${target}" was not found.`)
            return
        }
        for (const host of hosts) this.manager.updateHost(host.id, { groupId })
        this.hideContextMenu()
        this.refresh()
    }

    editTagsForSelected (hosts: ManagedHost[] = this.selectedHosts): void {
        if (!hosts.length) return
        const value = prompt(
            `Set tags for ${hosts.length} host${hosts.length === 1 ? '' : 's'} (comma separated):`,
            hosts.length === 1 ? ((hosts[0].tags || []).join(', ')) : '',
        )
        if (value === null) return
        const tags = value.split(',').map(t => t.trim()).filter(Boolean)
        for (const host of hosts) this.manager.updateHost(host.id, { tags })
        this.hideContextMenu()
        this.refresh()
    }

    /** One host — regular Edit; several — bulk edit of username/credentials of the SSH hosts */
    async bulkEditSelected (hosts: ManagedHost[] = this.selectedHosts): Promise<void> {
        if (hosts.length === 1) {
            await this.editHost(hosts[0], { stopPropagation () { } })
            this.hideContextMenu()
            return
        }
        if (!hosts.length) return
        const sshHosts = hosts.filter(h => h.type === 'ssh')
        const baseHost = sshHosts[0]
        if (!baseHost) {
            alert('Credentials can only be edited for SSH hosts.')
            return
        }
        const firstUsername = baseHost.username || ''
        const sameUsername = sshHosts.every(h => (h.username || '') === firstUsername)
        const modal = this.ngbModal.open(HostEditorComponent, { size: 'lg' })
        modal.componentInstance.host = { ...baseHost, username: sameUsername ? firstUsername : '' }
        modal.componentInstance.editMode = true
        modal.componentInstance.bulkHosts = sshHosts.map(h => ({ ...h }))
        modal.componentInstance.bulkUsernameMixed = !sameUsername
        this.hideContextMenu()
        try {
            await modal.result
            this.refresh()
        } catch { /* dismissed */ }
    }

    exportSelected (hosts: ManagedHost[] = this.selectedHosts): void {
        if (!hosts.length) return
        const groupIds = new Set(hosts.map(h => h.groupId).filter(Boolean))
        const json = JSON.stringify({
            version: 1,
            exportedAt: new Date().toISOString(),
            groups: this.groups.filter(g => groupIds.has(g.id)),
            hosts,
        }, null, 2)
        const blob = new Blob([json], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `connections-selected-${new Date().toISOString().slice(0, 10)}.json`
        a.click()
        URL.revokeObjectURL(url)
        this.hideContextMenu()
    }

    buildSshCommand (host: ManagedHost): string | null {
        return buildSshCommand(host, this.hosts)
    }

    /** "Copy SSH command" is offered for one SSH host only: Telnet / Serial have no ssh command */
    canCopySshCommand (host: ManagedHost): boolean {
        return host.type === 'ssh' && this.getMoveScope(host).length === 1
    }

    copySshCommands (hosts: ManagedHost[] = this.selectedHosts): void {
        if (hosts.length !== 1 || hosts[0].type !== 'ssh') return
        const commands = hosts.map(h => this.buildSshCommand(h))
        const rejected = hosts.filter((h, i) => commands[i] === null)
        if (rejected.length) {
            this.hideContextMenu()
            alert(`SSH command was not copied: host address, username or jump host contains a line break, a quote, one of & | < > ^ (or a comma in a jump host) or starts with "-".\n\nCheck these hosts:\n${rejected.map(h => h.name).join('\n')}`)
            return
        }
        const text = commands.join('\n')
        if (!text) return
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text)
        } else {
            const textarea = document.createElement('textarea')
            textarea.value = text
            textarea.style.position = 'fixed'
            textarea.style.opacity = '0'
            document.body.appendChild(textarea)
            textarea.select()
            document.execCommand('copy')
            textarea.remove()
        }
        this.hideContextMenu()
    }

    private showContextMenu (x: number, y: number, host: ManagedHost): void {
        const hosts = this.getSelectionScope(host)
        const isBulk = hosts.length > 1
        this.hideContextMenu()

        const menu = document.createElement('div')
        menu.className = 'host-context-menu dropdown-menu show'
        menu.style.left = `${x}px`
        menu.style.top = `${y}px`

        const item = (label: string, icon: string, handler: () => void, danger = false) => {
            const button = document.createElement('button')
            button.type = 'button'
            button.className = `dropdown-item${danger ? ' text-danger' : ''}`
            button.innerHTML = `<i class="${icon} me-2"></i>${label}`
            button.addEventListener('click', event => {
                event.preventDefault()
                event.stopPropagation()
                handler()
            })
            menu.appendChild(button)
        }
        const divider = () => {
            const div = document.createElement('div')
            div.className = 'dropdown-divider'
            menu.appendChild(div)
        }

        item('Connect', 'fas fa-play', () => this.connectHosts(hosts))
        item('Open tabs', 'fas fa-columns', () => this.connectHosts(hosts))
        divider()
        item('Export', 'fas fa-file-export', () => this.exportSelected(hosts))
        if (!isBulk && hosts[0]?.type === 'ssh') item('Copy SSH command', 'fas fa-terminal', () => this.copySshCommands(hosts))
        item(isBulk ? 'Bulk edit' : 'Edit', 'fas fa-pencil-alt', () => this.bulkEditSelected(hosts))
        item('Duplicate', 'fas fa-copy', () => this.duplicateSelected(hosts))
        divider()
        item('Delete', 'fas fa-trash', () => this.deleteSelected(hosts), true)

        document.body.appendChild(menu)
        // keep the menu inside the window
        const rect = menu.getBoundingClientRect()
        menu.style.left = `${Math.max(4, Math.min(x, window.innerWidth - rect.width - 4))}px`
        menu.style.top = `${Math.max(4, Math.min(y, window.innerHeight - rect.height - 4))}px`
        this.contextMenuEl = menu
    }

    private hideContextMenu (): void {
        if (this.contextMenuEl) {
            this.contextMenuEl.remove()
            this.contextMenuEl = null
        }
    }

    private prepareForHostDelete (): void {
        this.hideContextMenu()
        this.draggedHost = null
        this.draggedGroup = null
        this.dragOverHostId = null
        this.dragOverGroupId = null
        ;(document.activeElement as HTMLElement | null)?.blur?.()
    }

    private restorePanelFocus (): void {
        setTimeout(() => {
            if (this.app.activeTab !== this || document.querySelector('.modal.show')) return
            this.searchInput?.nativeElement?.focus()
        }, 0)
    }

    private async connectHosts (hosts: ManagedHost[]): Promise<void> {
        for (const h of hosts) await this.manager.connect(h)
        this.hideContextMenu()
    }

    // ─── Group actions ─────────────────────────────────────────────────────────

    async addGroup (): Promise<void> {
        const modal = this.ngbModal.open(GroupEditorComponent)
        try {
            await modal.result
            this.refresh()
        } catch { /* dismissed */ }
    }

    async editGroup (group: HostGroup, event: Event): Promise<void> {
        event.stopPropagation()
        const modal = this.ngbModal.open(GroupEditorComponent)
        modal.componentInstance.group = { ...group }
        modal.componentInstance.editMode = true
        try {
            await modal.result
            this.refresh()
        } catch { /* dismissed */ }
    }

    /**
     * Deletes the group. Its hosts stay (moved out of the group) unless "Also delete its hosts" is
     * ticked — then a second confirmation lists them and the hosts that use them as a jump host.
     */
    async deleteGroup (group: HostGroup, event: Event): Promise<void> {
        event.stopPropagation()
        this.prepareForHostDelete()
        // let the menu close before the dialog
        await new Promise(resolve => setTimeout(resolve, 0))
        const allHosts = this.manager.getHosts()
        const groupHosts = allHosts.filter(h => h.groupId === group.id)
        const count = groupHosts.length
        const hostsLabel = (n: number) => `${n} host${n !== 1 ? 's' : ''}`

        // checkboxLabel / checkboxChecked go straight to Electron's message box (not in Tabby's typings)
        const first = await this.platform.showMessageBox({
            type: 'warning',
            message: `Delete group "${group.name}"?`,
            detail: count
                ? `Its ${hostsLabel(count)} stay and move out of the group, unless you tick the box below.`
                : 'The group is empty.',
            buttons: ['Delete', 'Cancel'],
            defaultId: 0,
            cancelId: 1,
            ...count ? { checkboxLabel: `Also delete its ${hostsLabel(count)}`, checkboxChecked: false } : {},
        } as MessageBoxOptions) as { response: number, checkboxChecked?: boolean }
        if (first.response !== 0) {
            this.restorePanelFocus()
            return
        }

        if (count && first.checkboxChecked === true) {
            const shown = 10
            const names = groupHosts.slice(0, shown).map(h => `• ${h.name}`).join('\n') +
                (count > shown ? `\n… and ${count - shown} more` : '')
            const brokenChains = hostsLosingJumpHost(allHosts, new Set(groupHosts.map(h => h.id)))
            let detail = `${names}\n\nTheir saved passwords are removed from the Vault. This cannot be undone.`
            if (brokenChains.length) {
                const users = brokenChains.slice(0, 5).map(h => h.name).join(', ') + (brokenChains.length > 5 ? ', …' : '')
                detail += brokenChains.length === 1
                    ? `\n\n${users} (outside the group) uses one of them as a jump host and will not connect until you pick another jump host.`
                    : `\n\n${hostsLabel(brokenChains.length)} outside the group use them as a jump host (${users}) and will not connect until you pick another jump host.`
            }
            const second = await this.platform.showMessageBox({
                type: 'warning',
                message: `Delete ${hostsLabel(count)} of group "${group.name}"?`,
                detail,
                buttons: [`Delete ${hostsLabel(count)}`, 'Cancel'],
                defaultId: 1,
                cancelId: 1,
            })
            if (second.response !== 0) {
                this.restorePanelFocus()
                return
            }
            for (const host of groupHosts) {
                await this.manager.deleteHost(host.id)
                this.selectedHostIds.delete(host.id)
            }
        }

        this.manager.deleteGroup(group.id)
        if (this.selectedGroup?.id === group.id) {
            this.selectedGroup = null
        }
        this.prepareForHostDelete()
        this.refresh()
        this.restorePanelFocus()
    }

    // ─── Import / Export ───────────────────────────────────────────────────────

    exportConnections (): void {
        const json = this.manager.exportData()
        const blob = new Blob([json], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `connections-${new Date().toISOString().slice(0, 10)}.json`
        a.click()
        URL.revokeObjectURL(url)
    }

    triggerImport (): void {
        document.getElementById('cm-import-file')?.click()
    }

    importConnections (event: Event): void {
        const input = event.target as HTMLInputElement
        const file = input.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = () => {
            try {
                const result = this.manager.importData(reader.result as string)
                this.refresh()
                const skipped = result.hostsSkipped + result.groupsSkipped
                alert(`Imported: ${result.groupsAdded} groups, ${result.hostsAdded} hosts` +
                    (skipped ? `\nAlready there, skipped: ${result.groupsSkipped} groups, ${result.hostsSkipped} hosts` : ''))
            } catch {
                alert('Import failed: invalid file format')
            }
        }
        reader.readAsText(file)
        input.value = ''
    }

    // ─── Helpers ───────────────────────────────────────────────────────────────

    getHostIcon (host: ManagedHost): string {
        switch (host.type) {
            case 'ssh': return 'fas fa-terminal'
            case 'telnet': return 'fas fa-network-wired'
            case 'serial': return 'fas fa-plug'
            default: return 'fas fa-server'
        }
    }

    getHostIconColor (host: ManagedHost): string {
        return this.getHostIconBg(host)
    }

    /** Theme palette colors, so icons follow the active Tabby color scheme */
    getHostIconBg (host: ManagedHost): string {
        switch (host.type) {
            case 'ssh': return 'var(--bs-cyan)'
            case 'telnet': return 'color-mix(in srgb, var(--bs-yellow) 55%, var(--bs-body-color))'
            case 'serial': return 'var(--bs-purple)'
            default: return 'var(--bs-blue)'
        }
    }

    getHostDescription (host: ManagedHost): string {
        const parts = [host.type]
        if (host.host) parts.push(host.host)
        if (host.username) parts.push(host.username)
        return parts.join(', ')
    }
}
