/** Pure derivation helpers for archived sessions. */
import type { SessionId, SessionListState, WorkspaceView } from '@deepseek-ai/dsh-client-runtime/client';
/** Projected display row for one archived session. */
export interface ArchivedSessionItem {
    id: SessionId;
    displayTitle: string;
    workspaceTitle: string;
    workspacePath: string;
    updatedAt: number;
}
/**
 * Project and order archived sessions from current runtime state.
 * @param list - session list state.
 * @param workspaces - workspace list.
 * @param archivedSessionIds - registry-global archive set.
 * @returns sorted list of archived sessions (newest updated first).
 */
export declare function deriveArchivedSessions(list: SessionListState, workspaces: readonly WorkspaceView[], archivedSessionIds: readonly SessionId[]): ArchivedSessionItem[];
/**
 * Relative time calculation helper.
 * @param updatedAt - last update timestamp.
 * @param now - current timestamp.
 * @returns calculated unit and magnitude.
 */
export declare function relativeTime(updatedAt: number, now: number): {
    unit: string;
    n: number;
};
//# sourceMappingURL=derive.d.ts.map