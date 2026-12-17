import { Component, OnInit, AfterViewInit, OnDestroy, Input, ViewChild, ViewChildren, ElementRef, QueryList, Injector, ViewContainerRef } from '@angular/core'
import { BaseTabComponent, HostAppService, HotkeysService, Platform, PlatformService } from 'tabby-core'
import { Subscription } from 'rxjs'
import { ConnectionManagerService } from '../services/connectionManager.service'
import { ManagedHost } from '../api'
import { cmGroupColor } from './groupEditor.component'

interface MultiExecPane {
    host: ManagedHost
    tab: BaseTabComponent
    followBottom: boolean
    /** Terminal has been inserted into its pane container */
    attached?: boolean
    container?: ViewContainerRef
    cleanupScroll?: () => void
}

/** @hidden */
@Component({
    selector: 'multi-exec-tab',
    template: require('./multiExecTab.component.html'),
    styles: [require('./multiExecTab.component.scss')],
})
export class MultiExecTabComponent extends BaseTabComponent implements OnInit, AfterViewInit, OnDestroy {
    static instances: MultiExecTabComponent[] = []

    @Input() hosts: ManagedHost[] = []
    @ViewChild('broadcastCapture') broadcastCapture: ElementRef<HTMLElement>
    @ViewChildren('paneBody', { read: ViewContainerRef }) paneBodies: QueryList<ViewContainerRef>

    panes: MultiExecPane[] = []
    targetIds = new Set<string>()
    broadcastFocused = false
    toolbarPinned = true

    isConnecting = false

    // ─── Drag & drop ───────────────────────────────────────────────────────────
    isDragOver = false
    draggedPaneIndex: number | null = null
    dragOverPaneIndex: number | null = null

    private paneBodySub: Subscription | null = null
    private autoScrollTimer: ReturnType<typeof setInterval> | null = null
    private resizeTimer: ReturnType<typeof setTimeout> | null = null

    // ─── Keyboard focus of the embedded terminals ──────────────────────────────
    private hotkeys: HotkeysService
    private platform: PlatformService
    private hostApp: HostAppService
    private focusSubs: Subscription[] = []
    private onDocumentFocusChange = (): void => { setTimeout(() => this.syncPaneFocus(), 0) }
    /** A broadcast paste (its confirmation) is in progress — extra paste hotkeys are ignored */
    private pasting = false
    /** When the last broadcast paste started: the same keystroke can arrive both as our own keydown and as Tabby's paste hotkey */
    private lastPasteAt = 0

    constructor (
        injector: Injector,
        public manager: ConnectionManagerService,
    ) {
        super(injector)
        this.title = 'MultiExec'
        this.icon = 'fas fa-broadcast-tower'
        this.hotkeys = injector.get(HotkeysService)
        this.platform = injector.get(PlatformService)
        this.hostApp = injector.get(HostAppService)
    }

    async ngOnInit (): Promise<void> {
        this.isConnecting = true
        for (const host of this.hosts) {
            const tab = await this.manager.createTerminalTab(host)
            if (!tab) continue
            this.panes.push({ host, tab, followBottom: true, attached: false })
            this.targetIds.add(host.id)
        }
        this.isConnecting = false
    }

    ngAfterViewInit (): void {
        this.paneBodySub = this.paneBodies.changes.subscribe(() => {
            this.attachTerminals()
        })
        if (this.paneBodies.length > 0) {
            this.attachTerminals()
        }
        MultiExecTabComponent.instances.push(this)
        // The embedded terminals are not Tabby tabs, so Tabby never blurs them. Tabby's terminal
        // reacts to hotkeys (paste, Ctrl+C, copy…) whenever its hasFocus is set, so a pane gets it
        // only while this tab is active and the caret is in that pane's terminal.
        document.addEventListener('focusin', this.onDocumentFocusChange)
        document.addEventListener('focusout', this.onDocumentFocusChange)
        this.focusSubs.push(
            this.focused$.subscribe(() => this.syncPaneFocus()),
            this.blurred$.subscribe(() => this.syncPaneFocus()),
            this.hotkeys.hotkey$.subscribe(hotkey => {
                if (hotkey === 'paste' && this.hasFocus && this.broadcastFocused && !this.panes.some(p => p.tab.hasFocus)) {
                    this.broadcastPaste()
                }
            }),
        )
        this.autoScrollTimer = setInterval(() => {
            this.panes.forEach(pane => {
                try {
                    const frontend = (pane.tab as any).frontend
                    const xterm = frontend?.xterm
                    if (!xterm) return
                    // Keep cursor visible even when terminal doesn't have DOM focus
                    if (xterm.options.cursorInactiveStyle !== 'block') {
                        xterm.options.cursorInactiveStyle = 'block'
                    }
                    // Detect overflow: if .xterm is taller than its parent .content,
                    // the cell height updated after fitAddon ran (stale-dimensions bug).
                    // Re-trigger fitAddon to compute the correct row count.
                    const xtermEl = xterm.element as HTMLElement | undefined
                    const contentEl = xtermEl?.parentElement
                    if (xtermEl && contentEl && xtermEl.offsetHeight > contentEl.offsetHeight + 2) {
                        this.scheduleResize(40)
                        return
                    }
                    if (!pane.followBottom) return
                    frontend.scrollToBottom()
                } catch { /* ignore */ }
            })
        }, 150)
    }

    private attachTerminals (): void {
        const containers = this.paneBodies.toArray()
        this.panes.forEach((pane, i) => {
            const container = containers[i]
            if (!container) return
            if (!pane.attached) {
                this.attachPane(pane, container)
            } else {
                pane.container = container
            }
        })
    }

    private attachPane (pane: MultiExecPane, container: ViewContainerRef): void {
        const containerEl = container.element.nativeElement as HTMLElement
        const paneEl = containerEl.closest('.me-pane') as HTMLElement | null
        const panesEl = containerEl.closest('.me-panes') as HTMLElement | null
        if (panesEl) {
            panesEl.style.gridAutoRows = 'minmax(0, 1fr)'
            panesEl.style.gridAutoColumns = 'minmax(0, 1fr)'
        }
        if (paneEl) {
            paneEl.style.minWidth = '0'
            paneEl.style.minHeight = '0'
            paneEl.style.width = '100%'
            paneEl.style.height = '100%'
        }
        containerEl.style.display = 'contents'
        containerEl.style.flex = '0 0 auto'
        containerEl.style.width = 'auto'
        containerEl.style.height = 'auto'
        containerEl.style.minHeight = '0'
        containerEl.style.minWidth = '0'
        containerEl.style.overflow = 'visible'
        if (!pane.attached) {
            pane.tab.insertIntoContainer(container)
            pane.attached = true
            pane.container = container
            const frontendReady = (pane.tab as any).frontendReady
            if (frontendReady?.subscribe) {
                frontendReady.subscribe(() => {
                    if (!this.panes.includes(pane)) return
                    this.syncPaneFocus()
                    pane.tab.emitVisibility(true)
                    this.normalizePaneLayout(pane)
                    this.setupScrollTracking(pane)
                    this.fitPane(pane)
                })
            }
            setTimeout(() => {
                if (!this.panes.includes(pane)) return
                pane.tab.emitFocused()
                this.syncPaneFocus()
                pane.tab.emitVisibility(true)
                this.normalizePaneLayout(pane)
                this.setupScrollTracking(pane)
                this.fitPane(pane)
            }, 0)
            setTimeout(() => {
                if (!this.panes.includes(pane)) return
                pane.tab.emitVisibility(true)
                this.fitPane(pane)
            }, 300)
        } else {
            pane.container = container
            this.normalizePaneLayout(pane)
        }
        setTimeout(() => this.fitPane(pane), 80)
    }

    /** Lets the terminal shrink inside the grid cell (min-size 0, full width/height) */
    private normalizePaneLayout (pane: MultiExecPane): void {
        try {
            const xtermEl = (pane.tab as any).frontend?.xterm.element as HTMLElement | undefined
            if (!xtermEl) return
            const paneEl = xtermEl.closest('.me-pane') as HTMLElement | null
            let containerEl: HTMLElement | null = xtermEl.parentElement
            while (containerEl && !containerEl.classList.contains('me-pane-body') && !containerEl.classList.contains('me-pane')) {
                containerEl = containerEl.parentElement
            }
            if (!containerEl && paneEl) containerEl = paneEl
            if (!containerEl) return
            const tabEl = (paneEl ?? containerEl).querySelector('ssh-tab, telnet-tab, serial-tab, base-terminal-tab, [class*="-tab"]') as HTMLElement | null
            const contentEl = (paneEl ?? containerEl).querySelector('.content') as HTMLElement | null
            for (const el of [paneEl, containerEl, tabEl, contentEl]) {
                if (!el) continue
                el.style.minWidth = '0'
                el.style.minHeight = '0'
                el.style.width = '100%'
                el.style.overflow = 'hidden'
            }
            if (paneEl) paneEl.style.height = '100%'
            if (tabEl) {
                tabEl.style.display = 'flex'
                tabEl.style.flex = '1 1 auto'
                tabEl.style.flexDirection = 'column'
            }
            if (contentEl) {
                contentEl.style.display = 'flex'
                contentEl.style.flex = '1 1 auto'
                contentEl.style.flexDirection = 'column'
            }
        } catch { /* ignore */ }
    }

    private setupScrollTracking (pane: MultiExecPane): void {
        if (pane.cleanupScroll) return  // already set up, skip
        let attempts = 0
        const trySetup = () => {
            if (pane.cleanupScroll) return  // set up by another caller meanwhile
            const xterm = (pane.tab as any).frontend?.xterm
            if (!xterm) {
                // First attempt: subscribe to frontendReady if available
                if (attempts === 0) {
                    const fr = (pane.tab as any).frontendReady
                    if (fr?.subscribe) {
                        fr.subscribe(() => setTimeout(() => trySetup(), 0))
                    }
                }
                // Always poll as fallback (covers dynamically added panes)
                attempts++
                if (attempts < 50) setTimeout(trySetup, 100)
                return
            }
            const xtermEl = xterm.element as HTMLElement | undefined
            if (!xtermEl) return

            // Detect user scrolling UP via wheel → disable auto-follow
            const onWheel = (e: WheelEvent) => {
                if (e.deltaY < 0) pane.followBottom = false
            }

            // Touch: finger moving down = scrolling up in content
            let touchStartY = 0
            const onTouchStart = (e: TouchEvent) => {
                touchStartY = e.touches[0]?.clientY ?? 0
            }
            const onTouchMove = (e: TouchEvent) => {
                const currentY = e.touches[0]?.clientY ?? 0
                if (currentY > touchStartY) pane.followBottom = false
            }

            xtermEl.addEventListener('wheel', onWheel, { passive: true })
            xtermEl.addEventListener('touchstart', onTouchStart, { passive: true })
            xtermEl.addEventListener('touchmove', onTouchMove, { passive: true })

            // Re-enable follow when user scrolls back to bottom
            xterm.onScroll((newViewportY: number) => {
                const baseY = xterm.buffer?.active?.baseY ?? newViewportY
                if (newViewportY >= baseY) pane.followBottom = true
            })

            pane.cleanupScroll = () => {
                xtermEl.removeEventListener('wheel', onWheel)
                xtermEl.removeEventListener('touchstart', onTouchStart)
                xtermEl.removeEventListener('touchmove', onTouchMove)
            }
        }
        trySetup()
    }


    private triggerResize (): void {
        const delays = [80, 250, 700]
        for (const delay of delays) this.scheduleResize(delay)
        setTimeout(() => this.broadcastCapture?.nativeElement?.focus(), 700)
    }

    /** Debounced window resize + fit of all panes */
    private scheduleResize (delay = 0): void {
        if (this.resizeTimer) clearTimeout(this.resizeTimer)
        this.resizeTimer = setTimeout(() => {
            this.resizeTimer = null
            window.dispatchEvent(new Event('resize'))
            this.fitAllPanes()
        }, delay)
    }

    /**
     * Sizes the xterm parent to the pane height minus header/toolbar, then runs fitAddon.
     * Shared by fitPane() and fitAllPanes().
     */
    private fitPaneFrontend (pane: MultiExecPane): void {
        const frontend = (pane.tab as any).frontend
        if (!frontend?.fitAddon || !frontend?.xterm?.element) return

        const xtermEl = frontend.xterm.element as HTMLElement

        // Walk up to the pane; the ViewContainerRef anchor may be display: contents.
        const paneEl = xtermEl.closest('.me-pane') as HTMLElement | null
        let containerEl: HTMLElement | null = xtermEl.parentElement
        while (containerEl && !containerEl.classList.contains('me-pane-body') && !containerEl.classList.contains('me-pane')) {
            containerEl = containerEl.parentElement
        }
        if (!containerEl && paneEl) containerEl = paneEl

        if (containerEl) {
            this.normalizePaneLayout(pane)
            const layoutEl = paneEl ?? containerEl
            const header = layoutEl.querySelector('.me-pane-header') as HTMLElement | null
            const toolbar = layoutEl.querySelector('terminal-toolbar, .terminal-toolbar') as HTMLElement | null
            const headerH = containerEl.classList.contains('me-pane') ? (header?.offsetHeight ?? 0) : 0
            const toolbarH = toolbar?.offsetHeight ?? 0
            const stableXtermParent = xtermEl.parentElement
            if (stableXtermParent) {
                const baseHeight = containerEl.clientHeight || layoutEl.clientHeight
                const nextHeight = Math.max(0, baseHeight - headerH - toolbarH)
                stableXtermParent.style.height = `${nextHeight}px`
                stableXtermParent.style.maxHeight = `${nextHeight}px`
                stableXtermParent.style.minHeight = '0'
                stableXtermParent.style.overflow = 'hidden'
            }
        }

        frontend.fitAddon.fit()
    }

    private fitPane (pane: MultiExecPane): void {
        try {
            this.fitPaneFrontend(pane)
        } catch { /* ignore */ }
    }

    private fitAllPanes (): void {
        for (const pane of this.panes) {
            try {
                this.fitPaneFrontend(pane)
            } catch { /* ignore */ }
        }
    }

    ngOnDestroy (): void {
        MultiExecTabComponent.instances = MultiExecTabComponent.instances.filter(i => i !== this)
        document.removeEventListener('focusin', this.onDocumentFocusChange)
        document.removeEventListener('focusout', this.onDocumentFocusChange)
        this.focusSubs.forEach(s => s.unsubscribe())
        if (this.autoScrollTimer) clearInterval(this.autoScrollTimer)
        if (this.resizeTimer) clearTimeout(this.resizeTimer)
        this.paneBodySub?.unsubscribe()
        for (const pane of this.panes) {
            pane.cleanupScroll?.()
            try {
                pane.tab.removeFromContainer()
                ;(pane.tab as any).session?.close?.()
                pane.tab.destroy()
            } catch { /* ignore */ }
        }
    }

    // ─── Host management ───────────────────────────────────────────────────────

    get availableHosts (): import('../api').ManagedHost[] {
        const inPanes = new Set(this.panes.map(p => p.host.id))
        return this.manager.getHosts().filter(h => !inPanes.has(h.id))
    }

    // ─── Add host search ────────────────────────────────────────────────────────

    addHostQuery = ''
    addHostFocused = false
    addHostHighlightIndex = -1

    get addHostResults (): import('../api').ManagedHost[] {
        const q = this.addHostQuery.toLowerCase().trim()
        if (!q) return []
        const groups = this.manager.getGroups()
        return this.availableHosts.filter(h => {
            const groupName = groups.find(g => g.id === h.groupId)?.name ?? ''
            return h.name.toLowerCase().includes(q) ||
                (h.host ?? '').toLowerCase().includes(q) ||
                (h.username ?? '').toLowerCase().includes(q) ||
                (h.type ?? '').toLowerCase().includes(q) ||
                (h.notes ?? '').toLowerCase().includes(q) ||
                groupName.toLowerCase().includes(q) ||
                (h.tags || []).some(tag => tag.toLowerCase().includes(q))
        })
    }

    onAddHostKeyDown (event: KeyboardEvent): void {
        const results = this.addHostResults
        if (event.key === 'ArrowDown') {
            event.preventDefault()
            this.addHostHighlightIndex = Math.min(this.addHostHighlightIndex + 1, results.length - 1)
        } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            this.addHostHighlightIndex = Math.max(this.addHostHighlightIndex - 1, -1)
        } else if (event.key === 'Enter') {
            event.preventDefault()
            const idx = this.addHostHighlightIndex >= 0 ? this.addHostHighlightIndex : 0
            const host = results[idx]
            if (host) this.selectAddHost(host)
        } else if (event.key === 'Escape') {
            this.addHostQuery = ''
            this.addHostFocused = false
            this.addHostHighlightIndex = -1
        } else {
            this.addHostHighlightIndex = -1
        }
    }

    selectAddHost (host: import('../api').ManagedHost): void {
        this.addHostQuery = ''
        this.addHostFocused = false
        this.addHostHighlightIndex = -1
        this.addHost(host)
    }

    onAddHostBlur (): void {
        setTimeout(() => {
            this.addHostFocused = false
            this.addHostHighlightIndex = -1
        }, 150)
    }

    /** Attaches a newly added pane as soon as its container is rendered */
    private attachPaneWhenReady (pane: MultiExecPane, attempts = 0): void {
        if (!this.panes.includes(pane) || pane.attached) return
        const idx = this.panes.indexOf(pane)
        const container = this.paneBodies.toArray()[idx]
        if (container) {
            this.attachPane(pane, container)
            return
        }
        if (attempts < 50) setTimeout(() => this.attachPaneWhenReady(pane, attempts + 1), 50)
    }

    getHostGroupColor (host: ManagedHost): string | null {
        const group = this.manager.getGroups().find(g => g.id === host.groupId)
        return group ? cmGroupColor(group.color) : null
    }

    getHostGroupName (host: ManagedHost): string {
        return this.manager.getGroups().find(g => g.id === host.groupId)?.name ?? ''
    }

    removePane (pane: MultiExecPane): void {
        const idx = this.panes.indexOf(pane)
        if (idx === -1) return
        this.panes.splice(idx, 1)
        this.targetIds.delete(pane.host.id)
        pane.cleanupScroll?.()
        try {
            pane.tab.removeFromContainer()
            ;(pane.tab as any).session?.close?.()
            pane.tab.destroy()
        } catch { /* ignore */ }
        this.triggerResize()
    }

    async addHost (host: import('../api').ManagedHost): Promise<void> {
        if (this.panes.some(p => p.host.id === host.id)) return
        const tab = await this.manager.createTerminalTab(host)
        if (!tab) return
        const pane: MultiExecPane = { host, tab, followBottom: true, attached: false }
        this.panes.push(pane)
        // Don't add to targetIds yet — wait until the session is open so that
        // a broadcast sent immediately after addHost() doesn't silently drop
        // because the terminal hasn't been attached / the SSH handshake isn't done.
        this.waitForSessionOpen(tab, host.id)
        // Scroll tracking: attachTerminals() fires via paneBodies.changes but may
        // expire before xterm is ready on slow connections. Re-try after session open.
        this.waitForXtermThenSetupScroll(pane)
        setTimeout(() => this.attachPaneWhenReady(pane), 0)
    }

    private waitForXtermThenSetupScroll (pane: MultiExecPane): void {
        let attempts = 0
        const timer = setInterval(() => {
            attempts++
            if (!this.panes.includes(pane)) { clearInterval(timer); return }
            if (pane.cleanupScroll) { clearInterval(timer); return }
            if ((pane.tab as any).frontend?.xterm?.element) {
                clearInterval(timer)
                this.setupScrollTracking(pane)
            }
            if (attempts >= 150) clearInterval(timer)  // give up after 30 s
        }, 200)
    }

    private waitForSessionOpen (tab: import('tabby-core').BaseTabComponent, hostId: string): void {
        let done = false
        tab.destroyed$.subscribe(() => { done = true })

        const pollInterval = 200  // ms
        const maxAttempts = 150   // 30 s total
        let attempts = 0
        const timer = setInterval(() => {
            attempts++
            const session = (tab as any).session
            if (session?.open) {
                clearInterval(timer)
                this.targetIds.add(hostId)
                return
            }
            if (done || attempts >= maxAttempts || !this.panes.some(p => p.host.id === hostId)) {
                clearInterval(timer)
            }
        }, pollInterval)
    }

    // ─── Grid layout ───────────────────────────────────────────────────────────

    trackByPane (index: number, pane: MultiExecPane): any {
        return (pane?.tab as any)?.id ?? pane?.host.id
    }

    get gridStyle (): Record<string, string> {
        const n = this.panes.length
        // Pick the column count from the window aspect ratio so cells stay close to square
        const usableWidth = Math.max(320, window.innerWidth || 0)
        const usableHeight = Math.max(240, (window.innerHeight || 0) - 110)
        const aspect = usableWidth / usableHeight
        const cols = Math.max(1, Math.min(n || 1, Math.ceil(Math.sqrt((n || 1) * aspect))))
        const rows = Math.ceil(n / cols)
        return {
            'grid-template-columns': Array(cols).fill('minmax(0, 1fr)').join(' '),
            'grid-template-rows': Array(rows).fill('minmax(0, 1fr)').join(' '),
            'grid-auto-rows': 'minmax(0, 1fr)',
            'grid-auto-columns': 'minmax(0, 1fr)',
        }
    }

    // ─── Target management ─────────────────────────────────────────────────────

    isTarget (host: ManagedHost): boolean {
        return this.targetIds.has(host.id)
    }

    toggleTarget (host: ManagedHost): void {
        if (this.targetIds.has(host.id)) {
            this.targetIds.delete(host.id)
        } else {
            this.targetIds.add(host.id)
        }
    }

    selectAll (): void {
        this.panes.forEach(p => this.targetIds.add(p.host.id))
    }

    deselectAll (): void {
        this.targetIds.clear()
    }

    toggleToolbar (): void {
        this.toolbarPinned = !this.toolbarPinned
        for (const pane of this.panes) {
            // Try Angular elementRef first, then internal _elementRef
            let el: HTMLElement | null =
                (pane.tab as any).elementRef?.nativeElement ??
                (pane.tab as any)._elementRef?.nativeElement ??
                null

            // Fallback: walk up from xterm element to find the tab host element
            if (!el) {
                const xtermEl = (pane.tab as any).frontend?.xterm?.element as HTMLElement | undefined
                if (xtermEl) {
                    let cur: HTMLElement | null = xtermEl.parentElement
                    while (cur && !cur.classList.contains('me-pane')) {
                        cur = cur.parentElement
                    }
                    // tab element is a child of .me-pane (sibling of .me-pane-body)
                    el = cur?.querySelector('ssh-tab, telnet-tab, serial-tab, [class*="-tab"]') ?? null
                }
            }

            if (el) el.classList.toggle('toolbar-pinned', this.toolbarPinned)
        }
        setTimeout(() => this.fitAllPanes(), 100)
    }

    // ─── Broadcast keyboard input ───────────────────────────────────────────────

    onBroadcastKeyDown (event: KeyboardEvent): void {
        if (this.targetIds.size === 0) return

        // Ctrl+V pastes on Windows / Linux like in any other app (Tabby's own paste hotkeys there are
        // Ctrl+Shift+V and Shift+Insert, which come through hotkey$). Without this Ctrl+V went out as ^V.
        if (this.hostApp.platform !== Platform.macOS && event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey
            && event.key.toLowerCase() === 'v') {
            event.preventDefault()
            this.broadcastPaste()
            return
        }

        let data: string | null = null

        if (event.ctrlKey && !event.altKey) {
            const k = event.key.toLowerCase()
            if (k.length === 1 && k >= 'a' && k <= 'z') {
                // Ctrl+Shift+letter is a Tabby hotkey on Windows / Linux (Ctrl+Shift+V paste, Ctrl+Shift+C copy),
                // not a control character — do not broadcast it
                if (!event.shiftKey) data = String.fromCharCode(k.charCodeAt(0) - 96)  // Ctrl+A=\x01 … Ctrl+Z=\x1a
            } else if (k === '[') { data = '\x1b' }
            else if (k === '\\') { data = '\x1c' }
            else if (k === ']') { data = '\x1d' }
            else if (k === '^' || k === '6') { data = '\x1e' }
            else if (k === '_' || k === '-') { data = '\x1f' }
        } else if (!event.ctrlKey && !event.altKey && !event.metaKey) {
            // Shift+PageUp/Down = scroll viewport in xterm — let pass through
            if (event.shiftKey && (event.key === 'PageUp' || event.key === 'PageDown')) return
            switch (event.key) {
                case 'Enter':     data = '\r';        break
                case 'Backspace': data = '\x7f';      break
                case 'Tab':       data = '\t';        break
                case 'Escape':    data = '\x1b';      break
                case 'Delete':    data = '\x1b[3~';   break
                case 'ArrowUp':   data = event.shiftKey ? '\x1b[1;2A' : '\x1b[A'; break
                case 'ArrowDown': data = event.shiftKey ? '\x1b[1;2B' : '\x1b[B'; break
                case 'ArrowRight':data = event.shiftKey ? '\x1b[1;2C' : '\x1b[C'; break
                case 'ArrowLeft': data = event.shiftKey ? '\x1b[1;2D' : '\x1b[D'; break
                case 'Home':      data = '\x1b[H';    break
                case 'End':       data = '\x1b[F';    break
                case 'PageUp':    data = '\x1b[5~';   break
                case 'PageDown':  data = '\x1b[6~';   break
                case 'F1':  data = '\x1bOP';  break
                case 'F2':  data = '\x1bOQ';  break
                case 'F3':  data = '\x1bOR';  break
                case 'F4':  data = '\x1bOS';  break
                case 'F5':  data = '\x1b[15~'; break
                case 'F6':  data = '\x1b[17~'; break
                case 'F7':  data = '\x1b[18~'; break
                case 'F8':  data = '\x1b[19~'; break
                case 'F9':  data = '\x1b[20~'; break
                case 'F10': data = '\x1b[21~'; break
                case 'F11': data = '\x1b[23~'; break
                case 'F12': data = '\x1b[24~'; break
                default:
                    if (event.key.length === 1) data = event.key
            }
        }

        if (data !== null) {
            event.preventDefault()
            this.sendToTargets(data)
        }
    }

    /** hasFocus of each embedded terminal = this tab is active and the caret is in that terminal */
    private syncPaneFocus (): void {
        const active = document.activeElement
        for (const pane of this.panes) {
            const xtermEl = (pane.tab as any).frontend?.xterm?.element as HTMLElement | undefined
            // Tabby attaches the terminal only once it has focus — leave a pane alone until then
            if (!xtermEl) continue
            pane.tab.hasFocus = this.hasFocus && !!active && xtermEl.contains(active)
        }
    }

    /** Right click on the broadcast row: paste or a menu with Paste, as the terminal "Right click" setting says */
    async onBroadcastContextMenu (event: MouseEvent): Promise<void> {
        event.preventDefault()
        if (this.targetIds.size === 0) return
        ;(event.currentTarget as HTMLElement | null)?.focus()
        if (this.config.store.terminal.rightClick === 'menu') {
            this.platform.popupContextMenu([{ label: 'Paste', click: () => this.broadcastPaste() }], event)
        } else {
            this.broadcastPaste()
        }
    }

    /** Paste the clipboard once into every targeted terminal; multi-line text needs one confirmation */
    private async broadcastPaste (): Promise<void> {
        if (this.pasting) return
        if (Date.now() - this.lastPasteAt < 300) return
        this.lastPasteAt = Date.now()
        const targets = (): MultiExecPane[] => this.panes.filter(p => this.targetIds.has(p.host.id) && (p.tab as any).session?.open)
        if (!targets().length) return
        let data = this.platform.readClipboard()
        if (!data) return
        // Same newline handling as Tabby's own paste
        data = this.hostApp.platform === Platform.Windows ? data.replaceAll('\r\n', '\r') : data.replaceAll('\n', '\r')
        const terminalConfig = this.config.store.terminal
        if (terminalConfig.replaceNewlinesWithSpacesOnPaste) {
            data = data.replace(/[\r\n]+/g, ' ')
        }
        if (terminalConfig.trimWhitespaceOnPaste && data.indexOf('\r') === data.length - 1) {
            data = data.substring(0, data.length - 1)
        }
        this.pasting = true
        try {
            if (data.includes('\r') || data.includes('\n')) {
                const lines = data.split(/\r\n|\r|\n/).filter(l => l.length > 0).length
                const count = targets().length
                const result = (await this.platform.showMessageBox({
                    type: 'warning',
                    message: `Paste ${lines} line${lines !== 1 ? 's' : ''} into ${count} terminal${count !== 1 ? 's' : ''}?`,
                    detail: data.slice(0, 1000),
                    buttons: ['Paste', 'Cancel'],
                    defaultId: 0,
                    cancelId: 1,
                })).response
                if (result === 1) return
            }
            for (const pane of targets()) {
                let paneData = data
                const frontend = (pane.tab as any).frontend
                if (terminalConfig.bracketedPaste && frontend?.supportsBracketedPaste?.()) {
                    paneData = `\x1b[200~${paneData}\x1b[201~`
                }
                ;(pane.tab as any).sendInput(paneData)
            }
        } finally {
            this.pasting = false
        }
    }

    // ─── External drop (host from connectionPanel) ─────────────────────────────

    private sendToTargets (data: string): void {
        for (const pane of this.panes) {
            if (!this.targetIds.has(pane.host.id)) continue
            const session = (pane.tab as any).session
            if (!session?.open) continue
            // Стрелки и Home/End кодируются по режиму терминала ЭТОЙ панели, как это делает xterm.js:
            // если программа включила application cursor keys (vim, htop, mc и т.п.) — ESC O x, иначе ESC [ x
            let paneData = data
            if (/^\x1b\[[ABCDHF]$/.test(data)) {
                const xterm = (pane.tab as any).frontend?.xterm
                if (xterm?.modes?.applicationCursorKeysMode) paneData = '\x1bO' + data[2]
            }
            ;(pane.tab as any).sendInput(paneData)
        }
    }

    onLayoutDragOver (event: DragEvent): void {
        if (this.draggedPaneIndex !== null) return
        event.preventDefault()
        this.isDragOver = true
    }

    onLayoutDragLeave (event: DragEvent): void {
        const related = event.relatedTarget as HTMLElement | null
        const current = event.currentTarget as HTMLElement | null
        if (!related || !current?.contains(related)) {
            this.isDragOver = false
        }
    }

    async onLayoutDrop (event: DragEvent): Promise<void> {
        if (this.draggedPaneIndex !== null) return
        event.preventDefault()
        this.isDragOver = false
        const hostId = event.dataTransfer?.getData('text/plain')
        if (!hostId) return
        const host = this.manager.getHosts().find(h => h.id === hostId)
        if (!host) return
        if (this.panes.some(p => p.host.id === hostId)) return
        await this.addHost(host)
    }

    // ─── Pane reorder drag ─────────────────────────────────────────────────────

    onPaneHeaderDragStart (event: DragEvent, index: number): void {
        this.draggedPaneIndex = index
        event.dataTransfer?.setData('application/x-me-pane', String(index))
        event.stopPropagation()
    }

    onPaneDragOver (event: DragEvent, index: number): void {
        if (this.draggedPaneIndex === null) return
        event.preventDefault()
        event.stopPropagation()
        this.dragOverPaneIndex = index
    }

    onPaneDragLeave (): void {
        this.dragOverPaneIndex = null
    }

    onPaneDrop (event: DragEvent, targetIndex: number): void {
        event.stopPropagation()
        const srcIdx = this.draggedPaneIndex
        this.draggedPaneIndex = null
        this.dragOverPaneIndex = null
        if (srcIdx === null || srcIdx === targetIndex) return
        const moved = this.panes.splice(srcIdx, 1)[0]
        this.panes.splice(targetIndex, 0, moved)
        this.scheduleResize(100)
    }

    onPaneDragEnd (): void {
        this.draggedPaneIndex = null
        this.dragOverPaneIndex = null
    }

    getHostIcon (host: ManagedHost): string {
        switch (host.type) {
            case 'ssh': return 'fas fa-terminal'
            case 'telnet': return 'fas fa-network-wired'
            case 'serial': return 'fas fa-plug'
            default: return 'fas fa-server'
        }
    }
}
