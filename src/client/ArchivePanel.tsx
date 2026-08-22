/** Draggable overlay panel holding the archived-session list. */
import { useCallback, useRef, useSyncExternalStore } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots'
import type {
  SessionId, SessionListState, SnapshotStore, WorkspaceListState,
} from '@deepseek-ai/dsh-client-runtime/client'
import { IconArchiveOutline20, IconCloseOutline16 } from '@deepseek-ai/dsh-client-ui-primitives'
import { ArchivedSessions } from './ArchivedSessions.tsx'
import type { ArchiveTranslate } from './ArchivedSessions.tsx'
import type { ArchivePanelState } from './store.ts'
import css from './ArchivedSessions.module.css'

/** Default placement when the panel has never been dragged. */
const DEFAULT_PLACEMENT = { x: 268, y: 96 }

/** Keep the panel's top-left inside the overlay layer by this margin. */
const EDGE_MARGIN = 8

/**
 * Props the seat supplies: the global standard hook kit. `shell.overlay`
 * declares no inject face, so capabilities arrive through the factory closure.
 */
export interface ArchivePanelProps {
  useSessions: SnapshotSelectorHook<SessionListState>
  useWorkspaces: SnapshotSelectorHook<WorkspaceListState>
}

/** Dependencies closed over by the seat component. */
export interface ArchivePanelDeps {
  store: SnapshotStore<ArchivePanelState>
  open: (sessionId: SessionId) => void
  t: ArchiveTranslate
}

/**
 * Build the overlay panel: a header that drags, a close control, and the list.
 *
 * The panel stays open until closed. The shell's overlay layer is
 * `pointer-events: none` with `auto` on its children, so a click anywhere else
 * never reaches this component and cannot dismiss it — persistence is the
 * layer's own default rather than behaviour added here.
 * @param deps - panel store, session opener, and translator.
 * @returns the seat component for `shell.overlay`.
 */
export function createArchivePanel({ store, open, t }: ArchivePanelDeps) {
  return function ArchivePanel({ useSessions, useWorkspaces }: ArchivePanelProps) {
    const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
    const ref = useRef<HTMLDivElement | null>(null)
    const drag = useRef<{ dx: number; dy: number } | null>(null)

    const onPointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
      const node = ref.current
      if (!node || event.button !== 0) return
      const box = node.getBoundingClientRect()
      drag.current = { dx: event.clientX - box.left, dy: event.clientY - box.top }
      event.currentTarget.setPointerCapture(event.pointerId)
    }, [])

    const onPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
      const held = drag.current
      const node = ref.current
      const layer = node?.offsetParent?.getBoundingClientRect()
      if (!held || !node || !layer) return
      const maxX = Math.max(layer.width - node.offsetWidth - EDGE_MARGIN, EDGE_MARGIN)
      const maxY = Math.max(layer.height - node.offsetHeight - EDGE_MARGIN, EDGE_MARGIN)
      const x = Math.min(Math.max(event.clientX - layer.left - held.dx, EDGE_MARGIN), maxX)
      const y = Math.min(Math.max(event.clientY - layer.top - held.dy, EDGE_MARGIN), maxY)
      store.update((draft) => { draft.placement = { x, y } })
    }, [])

    const onPointerUp = useCallback(() => { drag.current = null }, [])

    if (!state.open) return null
    const place = state.placement ?? DEFAULT_PLACEMENT

    return (
      <div
        ref={ref}
        className={css.archivePanel}
        style={{ left: `${place.x}px`, top: `${place.y}px` }}
        role="dialog"
        aria-label={t('archive.section.aria')}
      >
        <div
          className={css.archivePanelHead}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <IconArchiveOutline20 size={16} />
          <span className={css.archivePanelTitle}>{t('archive.section.aria')}</span>
          <button
            type="button"
            className={css.archivePanelClose}
            aria-label={t('archive.close')}
            onPointerDown={(event) => { event.stopPropagation() }}
            onClick={() => { store.update((draft) => { draft.open = false }) }}
          >
            <IconCloseOutline16 />
          </button>
        </div>
        <ArchivedSessions useSessions={useSessions} useWorkspaces={useWorkspaces} open={open} t={t} />
        <div className={css.archivePanelFoot}>{t('archive.foot.hint')}</div>
      </div>
    )
  }
}
