import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import type { SessionId, SessionListState, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client';
/** Translate function type. */
export type ArchiveTranslate = (key: string, params?: Record<string, string | number>) => string;
/** Injected capability contract. */
export interface ArchiveInjected {
    open: (sessionId: SessionId) => void;
    unarchiveSession: (sessionId: SessionId) => Promise<void>;
    t: ArchiveTranslate;
}
/** Component props derived from Slot system. */
export interface ArchivedSessionsProps extends ArchiveInjected {
    useSessions: SnapshotSelectorHook<SessionListState>;
    useWorkspaces: SnapshotSelectorHook<WorkspaceListState>;
}
/** Sidebar archive disclosure with retained history navigation and one-click restore. */
export declare function ArchivedSessions({ useSessions, useWorkspaces, open, unarchiveSession, t, }: ArchivedSessionsProps): import("react").JSX.Element;
//# sourceMappingURL=ArchivedSessions.d.ts.map