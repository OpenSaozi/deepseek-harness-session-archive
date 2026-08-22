import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import type { SessionId, SessionListState, SnapshotStore, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client';
import type { ArchiveTranslate } from './ArchivedSessions.tsx';
import type { ArchivePanelState } from './store.ts';
/**
 * Props the seat supplies: the global standard hook kit. `shell.overlay`
 * declares no inject face, so capabilities arrive through the factory closure.
 */
export interface ArchivePanelProps {
    useSessions: SnapshotSelectorHook<SessionListState>;
    useWorkspaces: SnapshotSelectorHook<WorkspaceListState>;
}
/** Dependencies closed over by the seat component. */
export interface ArchivePanelDeps {
    store: SnapshotStore<ArchivePanelState>;
    open: (sessionId: SessionId) => void;
    t: ArchiveTranslate;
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
export declare function createArchivePanel({ store, open, t }: ArchivePanelDeps): ({ useSessions, useWorkspaces }: ArchivePanelProps) => import("react").JSX.Element | null;
//# sourceMappingURL=ArchivePanel.d.ts.map