/** Locale namespace and dictionaries for session archive. */

/** Namespace key for session archive translations. */
export const LOCALE_NS = 'session-archive'

/** Simplified Chinese dictionary. */
export const zh = {
  'archive.section': '已归档会话 ({n})',
  'archive.section.aria': '已归档会话',
  'archive.list.aria': '已归档会话列表',
  'archive.empty': '暂无已归档会话',
  'archive.restore': '还原',
  'archive.restoring': '还原中…',
  'archive.restore.aria': '还原会话“{name}”',
}

/** Translation dictionary key type. */
export type ArchiveLocaleKey = keyof typeof zh

/** English dictionary. */
export const en: Record<ArchiveLocaleKey, string> = {
  'archive.section': 'Archived ({n})',
  'archive.section.aria': 'Archived sessions',
  'archive.list.aria': 'Archived sessions list',
  'archive.empty': 'No archived sessions',
  'archive.restore': 'Restore',
  'archive.restoring': 'Restoring…',
  'archive.restore.aria': 'Restore session "{name}"',
}
