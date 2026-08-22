/**
 * Browser half: a sidebar footer action plus an overlay panel.
 *
 * Both seats are declared by the harness itself (`sidebar.footer.action` from
 * ui-sidebar, `shell.overlay` from ui-layout), so this package mounts without
 * any change to the harness. The archive set, the only durable fact here, comes
 * from `ctx.workspaces` through the global standard hook kit; this package adds
 * presentation and nothing else.
 */
import type { ClientContext, SessionId } from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import { createArchivePanel } from './ArchivePanel.tsx'
import { createArchiveButton } from './ArchiveButton.tsx'
import { createArchivePanelStore } from './store.ts'
import { LOCALE_NS, zh, en } from './locales.ts'

export type { ArchiveInjected, ArchivedSessionsProps, ArchiveTranslate } from './ArchivedSessions.tsx'
export type { ArchiveButtonProps, ArchiveButtonDeps } from './ArchiveButton.tsx'
export type { ArchivePanelProps, ArchivePanelDeps } from './ArchivePanel.tsx'
export type { ArchivePanelState, ArchivePanelPlacement } from './store.ts'

/** Registrant identity for both list seats. */
const SEAT_ID = 'session-archive'

/** Required services: slot registry, sessions, and locale. */
export const inject = ['slots', 'sessions', 'locale']

/**
 * Register dictionaries, then mount the footer action and the overlay panel.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => {
    const d1 = ctx.locale.register(LOCALE_NS, 'zh', zh)
    const d2 = ctx.locale.register(LOCALE_NS, 'en', en)
    return () => {
      d2()
      d1()
    }
  }, 'ui-session-archive: locales')

  // One store instance backs both seats, so the action's pressed state and the
  // panel's mounted state are the same fact rather than two that can diverge.
  const store = createArchivePanelStore()
  const t = ctx.locale.bind(LOCALE_NS)
  const openSession = (sessionId: SessionId): void => { ctx.sessions.open(sessionId) }

  ctx.slots.inject('sidebar.footer.action', () =>
    ctx.slots.register({
      name: 'sidebar.footer.action',
      id: SEAT_ID,
    }, createArchiveButton({ store, t })))

  ctx.slots.inject('shell.overlay', () =>
    ctx.slots.register({
      name: 'shell.overlay',
      id: SEAT_ID,
    }, createArchivePanel({ store, open: openSession, t })))
}
