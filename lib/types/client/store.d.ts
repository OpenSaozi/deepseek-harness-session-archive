import type { SnapshotStore } from '@deepseek-ai/dsh-client-runtime/client';
/** Panel placement inside the shell overlay layer, in CSS pixels from its top-left. */
export interface ArchivePanelPlacement {
    x: number;
    y: number;
}
/** Browser-local presentation state; never a source of session or archive truth. */
export interface ArchivePanelState {
    /** Whether the panel is mounted in the overlay layer. */
    open: boolean;
    /**
     * Last dragged placement, or null while the panel has never been moved (the
     * panel then anchors to its default corner).
     */
    placement: ArchivePanelPlacement | null;
}
/**
 * Create the panel store.
 *
 * Persisted under a package-local name so the panel reopens where the user left
 * it. The store carries presentation only — the archive set itself always comes
 * from `ctx.workspaces`, so a stale persisted value can never contradict Host
 * truth.
 * @returns a snapshot store over the panel's presentation state.
 */
export declare function createArchivePanelStore(): SnapshotStore<ArchivePanelState>;
//# sourceMappingURL=store.d.ts.map