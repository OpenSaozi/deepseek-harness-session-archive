/** Locale namespace and dictionaries for session archive. */

/** Namespace key for session archive translations. */
export const LOCALE_NS = 'session-archive'

/** Simplified Chinese dictionary. */
export const zh = {
  'archive.section': '已归档会话 ({n})',
  'archive.section.aria': '已归档会话',
  'archive.list.aria': '已归档会话列表',
  'archive.empty': '暂无已归档会话',
  'archive.close': '关闭已归档会话面板',
  'archive.foot.hint': '点一条打开该会话 · 拖动标题栏可移动',
}

/** Translation dictionary key type. */
export type ArchiveLocaleKey = keyof typeof zh

/** English dictionary. */
export const en: Record<ArchiveLocaleKey, string> = {
  'archive.section': 'Archived ({n})',
  'archive.section.aria': 'Archived sessions',
  'archive.list.aria': 'Archived sessions list',
  'archive.empty': 'No archived sessions',
  'archive.close': 'Close archived sessions panel',
  'archive.foot.hint': 'Click a row to open it · drag the header to move',
}
