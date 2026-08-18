/** Browser half: register the archive sidebar section into ui-workspace's slot. */
import type { ClientContext, SessionId } from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-workspace/client'
import { ArchivedSessions } from './ArchivedSessions.tsx'
import type { ArchiveInjected } from './ArchivedSessions.tsx'
import { LOCALE_NS, zh, en } from './locales.ts'

export type { ArchiveInjected, ArchivedSessionsProps } from './ArchivedSessions.tsx'

/** Required services: slot registry, workspaces, sessions, and locale. */
export const inject = ['slots', 'workspaces', 'sessions', 'locale']

/**
 * Register dictionaries and mount the archive component into sidebar.workspaces.archive.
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

  const injected = (): ArchiveInjected => ({
    open: (sessionId: SessionId) => { ctx.sessions.open(sessionId) },
    unarchiveSession: async (sessionId: SessionId) => { await ctx.workspaces.unarchiveSession(sessionId) },
    t: ctx.locale.bind(LOCALE_NS),
  })

  ctx.slots.inject('sidebar.workspaces.archive', () =>
    ctx.slots.register({
      name: 'sidebar.workspaces.archive',
      inject: injected,
    }, ArchivedSessions))
}
