/** Archived sessions list body, rendered inside the overlay panel. */
import { useMemo } from 'react'
import clsx from 'clsx'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots'
import type { SessionId, SessionListState, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client'
import { deriveArchivedSessions, relativeTime } from './derive.ts'
import css from './ArchivedSessions.module.css'

/** Translate function type. */
export type ArchiveTranslate = (key: string, params?: Record<string, string | number>) => string

/**
 * Injected capability contract.
 *
 * Restore is absent by design: the Host `Workspace` service exposes
 * `archiveSession` and the archive set, but no inverse operation, so an
 * out-of-repo plugin cannot offer un-archiving without changing the harness.
 * Opening an archived session still works and is the supported way back in.
 */
export interface ArchiveInjected {
  open: (sessionId: SessionId) => void
  t: ArchiveTranslate
}

/** Component props: injected capabilities plus the global standard hook kit. */
export interface ArchivedSessionsProps extends ArchiveInjected {
  useSessions: SnapshotSelectorHook<SessionListState>
  useWorkspaces: SnapshotSelectorHook<WorkspaceListState>
}

/** Format relative time for display in archived rows. */
function archivedTimeLabel(updatedAt: number, now: number, t: ArchiveTranslate): string {
  const { unit, n } = relativeTime(updatedAt, now)
  return unit === 'now' ? (t('time.now') || '刚刚') : (t(`time.${unit}`, { n }) || `${n} ${unit}`)
}

/** Scrollable list of archived sessions; a row opens its session. */
export function ArchivedSessions({ useSessions, useWorkspaces, open, t }: ArchivedSessionsProps) {
  const list = useSessions(state => state)
  const workspaces = useWorkspaces(state => state.items)
  const archivedSessionIds = useWorkspaces(state => state.archivedSessionIds)

  const items = useMemo(
    () => deriveArchivedSessions(list, workspaces, archivedSessionIds),
    [list, workspaces, archivedSessionIds],
  )
  const now = Date.now()

  return (
    <div className={css.archiveList} role="tree" aria-label={t('archive.list.aria')}>
      {items.length === 0 && <div className={css.archiveEmpty}>{t('archive.empty')}</div>}
      {items.map(item => (
        <button
          type="button"
          key={item.id}
          role="treeitem"
          aria-selected={list.current === item.id}
          className={clsx(css.archiveOpen, list.current === item.id && css.archiveSelected)}
          title={item.workspacePath}
          onClick={() => { open(item.id) }}
        >
          <span className={css.archiveTitle}>{item.displayTitle}</span>
          <span className={css.archiveMeta}>
            <span>{item.workspaceTitle}</span>
            <span>{archivedTimeLabel(item.updatedAt, now, t)}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
