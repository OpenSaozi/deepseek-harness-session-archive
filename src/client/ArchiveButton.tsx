/** Sidebar footer action that toggles the archived-session panel. */
import { useSyncExternalStore } from 'react'
import clsx from 'clsx'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots'
import type { WorkspaceListState, SnapshotStore } from '@deepseek-ai/dsh-client-runtime/client'
import { IconArchiveOutline20 } from '@deepseek-ai/dsh-client-ui-primitives'
import type { ArchiveTranslate } from './ArchivedSessions.tsx'
import type { ArchivePanelState } from './store.ts'
import css from './ArchivedSessions.module.css'

/**
 * Props the seat itself supplies: the owner's column state plus the global
 * standard hook kit. `sidebar.footer.action` declares no inject face, so every
 * other dependency arrives through the factory's closure.
 */
export interface ArchiveButtonProps {
  /** Sidebar fold state from the owner: false renders the 56px rail. */
  wide: boolean
  useWorkspaces: SnapshotSelectorHook<WorkspaceListState>
}

/** Dependencies closed over by the seat component. */
export interface ArchiveButtonDeps {
  store: SnapshotStore<ArchivePanelState>
  t: ArchiveTranslate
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
export function createArchiveButton({ store, t }: ArchiveButtonDeps) {
  return function ArchiveButton({ wide, useWorkspaces }: ArchiveButtonProps) {
    const count = useWorkspaces(state => state.archivedSessionIds.length)
    const open = useSyncExternalStore(
      store.subscribe,
      () => store.getSnapshot().open,
      () => store.getSnapshot().open,
    )

    if (count === 0 && !open) return null

    return (
      <button
        type="button"
        className={clsx(css.archiveAction, open && css.archiveActionOpen, !wide && css.archiveActionRail)}
        aria-pressed={open}
        aria-label={t('archive.section', { n: count })}
        title={t('archive.section', { n: count })}
        onClick={() => { store.update((draft) => { draft.open = !draft.open }) }}
      >
        <IconArchiveOutline20 size={16} />
        {wide && <span className={css.archiveActionLabel}>{t('archive.section.aria')}</span>}
        {wide && count > 0 && <span className={css.archiveActionBadge}>{count}</span>}
      </button>
    )
  }
}
