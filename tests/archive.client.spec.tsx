// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import type {
  SessionId, SessionListState, SessionSummary, WorkspaceId, WorkspaceListState, WorkspaceView,
} from '@deepseek-ai/dsh-client-runtime/client'
import { Context } from '@deepseek-ai/cordis'
import { SlotRegistry } from '@deepseek-ai/dsh-client-runtime/client'
import { LocaleRuntime } from '@deepseek-ai/dsh-client-locale/client'
import { ArchivedSessions } from '../src/client/ArchivedSessions.tsx'
import { zh } from '../src/client/locales.ts'
import { apply, inject } from '../src/client/index.ts'

afterEach(cleanup)

const sid = (id: string) => id as SessionId
const wid = (id: string) => id as WorkspaceId

const summary = (id: string, updatedAt: number): SessionSummary => ({
  id: sid(id), displayTitle: id, title: id, running: false, blank: false, updatedAt,
})

const sessionState = (items: readonly SessionSummary[]): SessionListState => ({
  ids: items.map(item => item.id),
  byId: Object.fromEntries(items.map(item => [item.id, item])),
  current: undefined,
  phase: 'ready',
  subagentsByParent: {}, jobsBySession: {},
  currentAddress: undefined,
})

const workspace = (id: string, sessionIds: string[]): WorkspaceView => ({
  workspaceId: wid(id), path: `/projects/${id}`, title: id,
  sessionIds: sessionIds.map(sid), createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z',
})

const workspaceState = (items: readonly WorkspaceView[], archivedSessionIds: readonly SessionId[] = []): WorkspaceListState => ({
  items, archivedSessionIds, state: 'idle', phase: 'ready', error: null, baselinesReady: true,
})

function hook<T>(snapshot: T) {
  return function select<S>(selector: (state: T) => S): S { return selector(snapshot) }
}

const t = (key: string, params?: Record<string, string | number>) => {
  let template = zh[key as keyof typeof zh] ?? key
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      template = template.replace(`{${k}}`, String(v))
    }
  }
  return template
}

describe('ArchivedSessions Component', () => {
  it('toggles accordion, opens session, and restores', async () => {
    const s1 = summary('sess-1', Date.now() - 60000)
    const ws1 = workspace('ws-1', ['sess-1'])
    const sessions = sessionState([s1])
    const ws = workspaceState([ws1], [sid('sess-1')])

    const open = vi.fn()
    const unarchiveSession = vi.fn(async () => {})

    render(
      <ArchivedSessions
        useSessions={hook(sessions)}
        useWorkspaces={hook(ws)}
        open={open}
        unarchiveSession={unarchiveSession}
        t={t}
      />,
    )

    const toggleBtn = screen.getByRole('button', { name: /已归档会话 \(1\)/ })
    expect(toggleBtn).toBeDefined()

    // Expand accordion
    fireEvent.click(toggleBtn)
    expect(screen.getByText('sess-1')).toBeDefined()

    // Click to open session
    fireEvent.click(screen.getByText('sess-1'))
    expect(open).toHaveBeenCalledWith(sid('sess-1'))

    // Click restore
    const restoreBtn = screen.getByRole('button', { name: '还原会话“sess-1”' })
    fireEvent.click(restoreBtn)
    expect(unarchiveSession).toHaveBeenCalledWith(sid('sess-1'))

    await waitFor(() => {
      expect(restoreBtn.getAttribute('disabled')).toBeNull()
    })
  })

  it('renders empty message when no items', () => {
    const sessions = sessionState([])
    const ws = workspaceState([], [])

    render(
      <ArchivedSessions
        useSessions={hook(sessions)}
        useWorkspaces={hook(ws)}
        open={vi.fn()}
        unarchiveSession={vi.fn(async () => {})}
        t={t}
      />,
    )

    const toggleBtn = screen.getByRole('button', { name: /已归档会话 \(0\)/ })
    fireEvent.click(toggleBtn)
    expect(screen.getByText('暂无已归档会话')).toBeDefined()
  })
})

describe('ui-session-archive apply', () => {
  it('declares inject and registers into slot', async () => {
    expect(inject).toEqual(['slots', 'workspaces', 'sessions', 'locale'])

    const ctx = new Context()
    await ctx.plugin(SlotRegistry).await()
    const locale = new LocaleRuntime(ctx)
    ctx.provide('locale', locale)
    ctx.provide('workspaces', { unarchiveSession: vi.fn() } as never)
    ctx.provide('sessions', { open: vi.fn() } as never)

    const slots = ctx.get('slots') as SlotRegistry

    // Declare parent slot
    slots.register({
      name: 'root',
      children: {
        'sidebar.workspaces.archive': { kind: 'single', scope: 'root' },
      },
    } as never, () => null)

    const fiber = ctx.plugin({ inject: [...inject], apply })
    await fiber.await()

    expect(slots.entries('sidebar.workspaces.archive')).toHaveLength(1)
    await fiber.dispose()
    expect(slots.entries('sidebar.workspaces.archive')).toHaveLength(0)
  })
})
