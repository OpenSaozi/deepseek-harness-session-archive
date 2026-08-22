import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import type { WorkspaceListState, SnapshotStore } from '@deepseek-ai/dsh-client-runtime/client';
import type { ArchiveTranslate } from './ArchivedSessions.tsx';
import type { ArchivePanelState } from './store.ts';
/**
 * Props the seat itself supplies: the owner's column state plus the global
 * standard hook kit. `sidebar.footer.action` declares no inject face, so every
 * other dependency arrives through the factory's closure.
 */
export interface ArchiveButtonProps {
    /** Sidebar fold state from the owner: false renders the 56px rail. */
    wide: boolean;
    useWorkspaces: SnapshotSelectorHook<WorkspaceListState>;
}
/** Dependencies closed over by the seat component. */
export interface ArchiveButtonDeps {
    store: SnapshotStore<ArchivePanelState>;
    t: ArchiveTranslate;
}
/**
 * Build the footer action: shows the archived count and toggles the panel.
 *
 * The count reads the same Host-owned archive set the panel lists, so the badge
 * cannot drift from the panel's contents. The seat renders nothing while the
 * archive is empty and the panel closed, keeping the footer clean for users who
 * never archive.
 * @param deps - panel store and translator.
 * @returns the seat component for `sidebar.footer.action`.
 */
export declare function createArchiveButton({ store, t }: ArchiveButtonDeps): ({ wide, useWorkspaces }: ArchiveButtonProps) => import("react").JSX.Element | null;
//# sourceMappingURL=ArchiveButton.d.ts.map