/** Panel presentation state shared by the footer action and the overlay panel. */
import { createSnapshotStore } from '@deepseek-ai/dsh-client-runtime/client'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-runtime/client'

/** Panel placement inside the shell overlay layer, in CSS pixels from its top-left. */
export interface ArchivePanelPlacement {
  x: number
  y: number
}

/** Browser-local presentation state; never a source of session or archive truth. */
export interface ArchivePanelState {
  /** Whether the panel is mounted in the overlay layer. */
  open: boolean
  /**
   * Last dragged placement, or null while the panel has never been moved (the
   * panel then anchors to its default corner).
   */
  placement: ArchivePanelPlacement | null
}

/** Initial state: closed, unplaced. */
const INITIAL: ArchivePanelState = { open: false, placement: null }

/**
 * Create the panel store.
 *
 * Persisted under a package-local name so the panel reopens where the user left
 * it. The store carries presentation only — the archive set itself always comes
 * from `ctx.workspaces`, so a stale persisted value can never contradict Host
 * truth.
 * @returns a snapshot store over the panel's presentation state.
 */
export function createArchivePanelStore(): SnapshotStore<ArchivePanelState> {
  return createSnapshotStore<ArchivePanelState>(INITIAL, {
    persist: { name: 'dsh-session-archive/panel' },
  })
}
