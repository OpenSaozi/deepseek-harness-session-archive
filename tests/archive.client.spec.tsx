// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type {
  SessionId, SessionListState, SessionSummary, WorkspaceId, WorkspaceListState, WorkspaceView,
} from '@deepseek-ai/dsh-client-runtime/client'
import { Context } from '@deepseek-ai/cordis'
import { SlotRegistry } from '@deepseek-ai/dsh-client-runtime/client'
import { LocaleRuntime } from '@deepseek-ai/dsh-client-locale/client'
import { ArchivedSessions } from '../src/client/ArchivedSessions.tsx'
import { createArchiveButton } from '../src/client/ArchiveButton.tsx'
import { createArchivePanel } from '../src/client/ArchivePanel.tsx'
import { createArchivePanelStore } from '../src/client/store.ts'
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

const workspaceState = (
  items: readonly WorkspaceView[], archivedSessionIds: readonly SessionId[] = [],
): WorkspaceListState => ({
  items, archivedSessionIds, state: 'idle', phase: 'ready', error: null, baselinesReady: true,
  recentWorkspaceId: undefined,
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

describe('ArchivedSessions list', () => {
  it('lists archived sessions and opens the clicked row', () => {
    const sessions = sessionState([summary('sess-1', Date.now() - 60000)])
    const ws = workspaceState([workspace('ws-1', ['sess-1'])], [sid('sess-1')])
    const open = vi.fn()

    render(<ArchivedSessions useSessions={hook(sessions)} useWorkspaces={hook(ws)} open={open} t={t} />)

    fireEvent.click(screen.getByText('sess-1'))
    expect(open).toHaveBeenCalledWith(sid('sess-1'))
  })

  it('renders the empty message when nothing is archived', () => {
    render(
      <ArchivedSessions
        useSessions={hook(sessionState([]))}
        useWorkspaces={hook(workspaceState([], []))}
        open={vi.fn()}
        t={t}
      />,
    )

    expect(screen.getByText('暂无已归档会话')).toBeDefined()
  })
})

describe('ArchiveButton seat', () => {
  it('stays absent while the archive is empty and the panel closed', () => {
    const store = createArchivePanelStore()
    store.update((draft) => { draft.open = false })
    const Button = createArchiveButton({ store, t })

    const { container } = render(<Button wide useWorkspaces={hook(workspaceState([], []))} />)
    expect(container.firstChild).toBeNull()
  })

  it('shows the archived count and toggles the panel open', () => {
    const store = createArchivePanelStore()
    store.update((draft) => { draft.open = false })
    const Button = createArchiveButton({ store, t })
    const ws = workspaceState([workspace('ws-1', ['sess-1'])], [sid('sess-1')])

    render(<Button wide useWorkspaces={hook(ws)} />)

    const button = screen.getByRole('button', { name: /已归档会话 \(1\)/ })
    fireEvent.click(button)
    expect(store.getSnapshot().open).toBe(true)
  })
})

describe('ArchivePanel seat', () => {
  it('renders nothing while closed and the list once opened', () => {
    const store = createArchivePanelStore()
    store.update((draft) => { draft.open = false })
    const Panel = createArchivePanel({ store, open: vi.fn(), t })
    const sessions = sessionState([summary('sess-1', Date.now() - 60000)])
    const ws = workspaceState([workspace('ws-1', ['sess-1'])], [sid('sess-1')])

    const view = render(<Panel useSessions={hook(sessions)} useWorkspaces={hook(ws)} />)
    expect(view.container.firstChild).toBeNull()

    store.update((draft) => { draft.open = true })
    view.rerender(<Panel useSessions={hook(sessions)} useWorkspaces={hook(ws)} />)
    expect(screen.getByRole('dialog')).toBeDefined()
    expect(screen.getByText('sess-1')).toBeDefined()
  })

  it('closes through its close control', () => {
    const store = createArchivePanelStore()
    store.update((draft) => { draft.open = true })
    const Panel = createArchivePanel({ store, open: vi.fn(), t })

    render(
      <Panel useSessions={hook(sessionState([]))} useWorkspaces={hook(workspaceState([], []))} />,
    )

    fireEvent.click(screen.getByRole('button', { name: '关闭已归档会话面板' }))
    expect(store.getSnapshot().open).toBe(false)
  })
})

describe('ui-session-archive apply', () => {
  it('declares inject and registers into both harness seats', async () => {
    expect(inject).toEqual(['slots', 'sessions', 'locale'])

    const ctx = new Context()
    await ctx.plugin(SlotRegistry).await()
    const locale = new LocaleRuntime(ctx)
    ctx.provide('locale', locale)
    ctx.provide('sessions', { open: vi.fn() } as never)

    const slots = ctx.get('slots') as SlotRegistry

    slots.register({
      name: 'root',
      children: {
        'sidebar.footer.action': { kind: 'list', scope: 'root' },
        'shell.overlay': { kind: 'list', scope: 'root' },
      },
    } as never, () => null)

    const fiber = ctx.plugin({ inject: [...inject], apply })
    await fiber.await()

    expect(slots.entries('sidebar.footer.action')).toHaveLength(1)
    expect(slots.entries('shell.overlay')).toHaveLength(1)

    await fiber.dispose()
    expect(slots.entries('sidebar.footer.action')).toHaveLength(0)
    expect(slots.entries('shell.overlay')).toHaveLength(0)
  })
})
