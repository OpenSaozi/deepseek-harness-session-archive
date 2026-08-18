/** Browser half: register the archive sidebar section into ui-workspace's slot. */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
export type { ArchiveInjected, ArchivedSessionsProps } from './ArchivedSessions.tsx';
/** Required services: slot registry, workspaces, sessions, and locale. */
export declare const inject: string[];
/**
 * Register dictionaries and mount the archive component into sidebar.workspaces.archive.
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map