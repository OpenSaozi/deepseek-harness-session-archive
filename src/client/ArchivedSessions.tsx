/** Archived sessions sidebar accordion component. */
import { useMemo, useState } from 'react'
import clsx from 'clsx'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots'
import type { SessionId, SessionListState, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client'
import {
  IconArchiveOutline20, IconChevronDownOutline14, IconChevronRightOutline14,
} from '@deepseek-ai/dsh-client-ui-primitives'
import { deriveArchivedSessions, relativeTime } from './derive.ts'
import css from './ArchivedSessions.module.css'

/** Translate function type. */
export type ArchiveTranslate = (key: string, params?: Record<string, string | number>) => string

/** Injected capability contract. */
export interface ArchiveInjected {
  open: (sessionId: SessionId) => void
  unarchiveSession: (sessionId: SessionId) => Promise<void>
  t: ArchiveTranslate
}

/** Component props derived from Slot system. */
export interface ArchivedSessionsProps extends ArchiveInjected {
  useSessions: SnapshotSelectorHook<SessionListState>
  useWorkspaces: SnapshotSelectorHook<WorkspaceListState>
}

/** Format relative time for display in archived rows. */
function archivedTimeLabel(updatedAt: number, now: number, t: ArchiveTranslate): string {
  const { unit, n } = relativeTime(updatedAt, now)
  return unit === 'now' ? (t('time.now') || '刚刚') : (t(`time.${unit}`, { n }) || `${n} ${unit}`)
}

/** Sidebar archive disclosure with retained history navigation and one-click restore. */
export function ArchivedSessions({
  useSessions, useWorkspaces, open, unarchiveSession, t,
}: ArchivedSessionsProps) {
  const list = useSessions(state => state)
  const workspaces = useWorkspaces(state => state.items)
  const archivedSessionIds = useWorkspaces(state => state.archivedSessionIds)
  const [expanded, setExpanded] = useState(false)
  const [restoring, setRestoring] = useState<SessionId | null>(null)

  const items = useMemo(
    () => deriveArchivedSessions(list, workspaces, archivedSessionIds),
    [list, workspaces, archivedSessionIds],
  )
  const now = Date.now()

  const restore = (sessionId: SessionId): void => {
    if (restoring !== null) return
    setRestoring(sessionId)
    unarchiveSession(sessionId).catch((reason: unknown) => {
      console.warn('session restore rejected:', reason)
    }).finally(() => { setRestoring(null) })
  }

  return (
    <section className={css.archiveSection} aria-label={t('archive.section.aria')}>
      <button
        type="button"
        className={css.archiveHeader}
        aria-expanded={expanded}
        onClick={() => { setExpanded(value => !value) }}
      >
        <IconArchiveOutline20 size={16} />
        <span className={css.archiveHeaderTitle}>{t('archive.section', { n: archivedSessionIds.length })}</span>
        {expanded ? <IconChevronDownOutline14 /> : <IconChevronRightOutline14 />}
      </button>
      {expanded && (
        <div className={css.archiveList} role="tree" aria-label={t('archive.list.aria')}>
          {items.length === 0 && <div className={css.archiveEmpty}>{t('archive.empty')}</div>}
          {items.map(item => (
            <div className={css.archiveRow} key={item.id}>
              <button
                type="button"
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
              <button
                type="button"
                className={css.restoreButton}
                aria-label={t('archive.restore.aria', { name: item.displayTitle })}
                disabled={restoring !== null}
                onClick={() => { restore(item.id) }}
              >
                {restoring === item.id ? t('archive.restoring') : t('archive.restore')}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
