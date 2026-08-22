import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import type { SessionId, SessionListState, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client';
/** Translate function type. */
export type ArchiveTranslate = (key: string, params?: Record<string, string | number>) => string;
/**
 * Injected capability contract.
 *
 * Restore is absent by design: the Host `Workspace` service exposes
 * `archiveSession` and the archive set, but no inverse operation, so an
 * out-of-repo plugin cannot offer un-archiving without changing the harness.
 * Opening an archived session still works and is the supported way back in.
 */
export interface ArchiveInjected {
    open: (sessionId: SessionId) => void;
    t: ArchiveTranslate;
}
/** Component props: injected capabilities plus the global standard hook kit. */
export interface ArchivedSessionsProps extends ArchiveInjected {
    useSessions: SnapshotSelectorHook<SessionListState>;
    useWorkspaces: SnapshotSelectorHook<WorkspaceListState>;
}
/** Scrollable list of archived sessions; a row opens its session. */
export declare function ArchivedSessions({ useSessions, useWorkspaces, open, t }: ArchivedSessionsProps): import("react").JSX.Element;
//# sourceMappingURL=ArchivedSessions.d.ts.map