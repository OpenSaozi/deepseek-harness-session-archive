/** Pure derivation helpers for archived sessions. */
import type {
  SessionId, SessionListState, SessionSummary, WorkspaceView,
} from '@deepseek-ai/dsh-client-runtime/client'

/** Projected display row for one archived session. */
export interface ArchivedSessionItem {
  id: SessionId
  displayTitle: string
  workspaceTitle: string
  workspacePath: string
  updatedAt: number
}

/** Extract human title or fallback for a session. */
function sessionTitle(summary: SessionSummary): string {
  if (summary.displayTitle.trim().length > 0) return summary.displayTitle
  const fallback = summary.title?.trim()
  return fallback && fallback.length > 0 ? fallback : summary.id
}

/** Fallback workspace display title from working directory. */
function workspaceLabel(cwd: string | undefined): string {
  if (!cwd) return ''
  const trimmed = cwd.replace(/[/\\]+$/, '')
  const lastSlash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'))
  return lastSlash >= 0 ? trimmed.slice(lastSlash + 1) : trimmed
}

/**
 * Project and order archived sessions from current runtime state.
 * @param list - session list state.
 * @param workspaces - workspace list.
 * @param archivedSessionIds - registry-global archive set.
 * @returns sorted list of archived sessions (newest updated first).
 */
export function deriveArchivedSessions(
  list: SessionListState,
  workspaces: readonly WorkspaceView[],
  archivedSessionIds: readonly SessionId[],
): ArchivedSessionItem[] {
  const workspaceBySession = new Map<SessionId, WorkspaceView>()
  for (const workspace of workspaces) {
    for (const sessionId of workspace.sessionIds) {
      if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, workspace)
    }
  }
  const items: ArchivedSessionItem[] = []
  for (const id of archivedSessionIds) {
    const summary = list.byId[id]
    if (summary === undefined) continue
    const workspace = workspaceBySession.get(id)
    items.push({
      id,
      displayTitle: sessionTitle(summary),
      workspaceTitle: workspace?.title ?? workspaceLabel(summary.cwd),
      workspacePath: workspace?.path ?? summary.cwd ?? '',
      updatedAt: summary.updatedAt,
    })
  }
  items.sort((left, right) => right.updatedAt - left.updatedAt || (left.id < right.id ? -1 : 1))
  return items
}

/**
 * Relative time calculation helper.
 * @param updatedAt - last update timestamp.
 * @param now - current timestamp.
 * @returns calculated unit and magnitude.
 */
export function relativeTime(updatedAt: number, now: number): { unit: string; n: number } {
  const diffSec = Math.max(0, Math.floor((now - updatedAt) / 1000))
  if (diffSec < 60) return { unit: 'now', n: 0 }
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return { unit: 'minutes', n: diffMin }
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return { unit: 'hours', n: diffHour }
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 30) return { unit: 'days', n: diffDay }
  const diffMonth = Math.floor(diffDay / 30)
  if (diffMonth < 12) return { unit: 'months', n: diffMonth }
  return { unit: 'years', n: Math.floor(diffDay / 365) }
}
