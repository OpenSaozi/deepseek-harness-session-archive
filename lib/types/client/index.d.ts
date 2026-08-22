/**
 * Browser half: a sidebar footer action plus an overlay panel.
 *
 * Both seats are declared by the harness itself (`sidebar.footer.action` from
 * ui-sidebar, `shell.overlay` from ui-layout), so this package mounts without
 * any change to the harness. The archive set, the only durable fact here, comes
 * from `ctx.workspaces` through the global standard hook kit; this package adds
 * presentation and nothing else.
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
export type { ArchiveInjected, ArchivedSessionsProps, ArchiveTranslate } from './ArchivedSessions.tsx';
export type { ArchiveButtonProps, ArchiveButtonDeps } from './ArchiveButton.tsx';
export type { ArchivePanelProps, ArchivePanelDeps } from './ArchivePanel.tsx';
export type { ArchivePanelState, ArchivePanelPlacement } from './store.ts';
/** Required services: slot registry, sessions, and locale. */
export declare const inject: string[];
/**
 * Register dictionaries, then mount the footer action and the overlay panel.
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map