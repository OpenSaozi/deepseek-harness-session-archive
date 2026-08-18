window.__ModuleLoader__.load({
	id: "@deepseek-ai/dsh-client-ui-session-archive",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region ../../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		//#endregion
		//#region src/client/derive.ts
		/** Extract human title or fallback for a session. */
		function sessionTitle(summary) {
			if (summary.displayTitle.trim().length > 0) return summary.displayTitle;
			const fallback = summary.title?.trim();
			return fallback && fallback.length > 0 ? fallback : summary.id;
		}
		/** Fallback workspace display title from working directory. */
		function workspaceLabel(cwd) {
			if (!cwd) return "";
			const trimmed = cwd.replace(/[/\\]+$/, "");
			const lastSlash = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
			return lastSlash >= 0 ? trimmed.slice(lastSlash + 1) : trimmed;
		}
		/**
		* Project and order archived sessions from current runtime state.
		* @param list - session list state.
		* @param workspaces - workspace list.
		* @param archivedSessionIds - registry-global archive set.
		* @returns sorted list of archived sessions (newest updated first).
		*/
		function deriveArchivedSessions(list, workspaces, archivedSessionIds) {
			const workspaceBySession = /* @__PURE__ */ new Map();
			for (const workspace of workspaces) for (const sessionId of workspace.sessionIds) if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, workspace);
			const items = [];
			for (const id of archivedSessionIds) {
				const summary = list.byId[id];
				if (summary === void 0) continue;
				const workspace = workspaceBySession.get(id);
				items.push({
					id,
					displayTitle: sessionTitle(summary),
					workspaceTitle: workspace?.title ?? workspaceLabel(summary.cwd),
					workspacePath: workspace?.path ?? summary.cwd ?? "",
					updatedAt: summary.updatedAt
				});
			}
			items.sort((left, right) => right.updatedAt - left.updatedAt || (left.id < right.id ? -1 : 1));
			return items;
		}
		/**
		* Relative time calculation helper.
		* @param updatedAt - last update timestamp.
		* @param now - current timestamp.
		* @returns calculated unit and magnitude.
		*/
		function relativeTime(updatedAt, now) {
			const diffSec = Math.max(0, Math.floor((now - updatedAt) / 1e3));
			if (diffSec < 60) return {
				unit: "now",
				n: 0
			};
			const diffMin = Math.floor(diffSec / 60);
			if (diffMin < 60) return {
				unit: "minutes",
				n: diffMin
			};
			const diffHour = Math.floor(diffMin / 60);
			if (diffHour < 24) return {
				unit: "hours",
				n: diffHour
			};
			const diffDay = Math.floor(diffHour / 24);
			if (diffDay < 30) return {
				unit: "days",
				n: diffDay
			};
			const diffMonth = Math.floor(diffDay / 30);
			if (diffMonth < 12) return {
				unit: "months",
				n: diffMonth
			};
			return {
				unit: "years",
				n: Math.floor(diffDay / 365)
			};
		}
		//#endregion
		//#region \0dsh-css:packages/client/ui-session-archive/src/client/ArchivedSessions.module.css.mjs
		const css = ".Uy1_ZG_archiveSection{padding:4px var(--dsh-session-list-edge-inset,8px) 0 4px;border-top:1px solid var(--dsw-alias-border-l2);flex:none;margin:4px 0 0 -4px}.Uy1_ZG_archiveHeader{width:100%;height:32px;color:var(--dsw-alias-label-secondary);cursor:pointer;text-align:left;background:0 0;border:none;border-radius:6px;align-items:center;gap:6px;padding:0 6px;font-size:11px;display:flex}.Uy1_ZG_archiveHeader:hover{background:var(--dsw-alias-interactive-bg-hover)}.Uy1_ZG_archiveHeaderTitle{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;font-size:11px;font-weight:500;overflow:hidden}.Uy1_ZG_archiveList{max-height:176px;padding:2px 0 4px;overflow-y:auto}.Uy1_ZG_archiveRow{border-radius:8px;align-items:center;gap:6px;min-height:42px;padding:4px 6px;display:flex}.Uy1_ZG_archiveRow:hover{background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 72%, transparent)}.Uy1_ZG_archiveOpen{min-width:0;color:inherit;cursor:pointer;text-align:left;background:0 0;border:none;flex-direction:column;flex:1;justify-content:center;align-self:stretch;gap:2px;padding:0;display:flex}.Uy1_ZG_archiveSelected{background:var(--dsw-alias-interactive-bg-hover)}.Uy1_ZG_archiveTitle{text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:12px;line-height:17px;overflow:hidden}.Uy1_ZG_archiveMeta{color:var(--dsw-alias-label-tertiary);justify-content:space-between;gap:8px;font-size:10px;line-height:14px;display:flex}.Uy1_ZG_archiveMeta>span{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.Uy1_ZG_restoreButton{height:24px;color:var(--dsw-alias-brand);cursor:pointer;background:0 0;border:none;border-radius:6px;flex:none;padding:0 8px;font-size:11px}.Uy1_ZG_restoreButton:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.Uy1_ZG_restoreButton:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}.Uy1_ZG_archiveEmpty{color:var(--dsw-alias-label-tertiary);padding:8px;font-size:11px}";
		const tagId = "@deepseek-ai/dsh-client-ui-session-archive/ArchivedSessions.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-client-ui-session-archive";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ArchivedSessions_module_css_default = {
			"archiveList": "Uy1_ZG_archiveList",
			"archiveMeta": "Uy1_ZG_archiveMeta",
			"archiveEmpty": "Uy1_ZG_archiveEmpty",
			"archiveSelected": "Uy1_ZG_archiveSelected",
			"archiveSection": "Uy1_ZG_archiveSection",
			"archiveHeader": "Uy1_ZG_archiveHeader",
			"archiveHeaderTitle": "Uy1_ZG_archiveHeaderTitle",
			"archiveRow": "Uy1_ZG_archiveRow",
			"archiveTitle": "Uy1_ZG_archiveTitle",
			"restoreButton": "Uy1_ZG_restoreButton",
			"archiveOpen": "Uy1_ZG_archiveOpen"
		};
		//#endregion
		//#region src/client/ArchivedSessions.tsx
		/** Archived sessions sidebar accordion component. */
		/** Format relative time for display in archived rows. */
		function archivedTimeLabel(updatedAt, now, t) {
			const { unit, n } = relativeTime(updatedAt, now);
			return unit === "now" ? t("time.now") || "刚刚" : t(`time.${unit}`, { n }) || `${n} ${unit}`;
		}
		/** Sidebar archive disclosure with retained history navigation and one-click restore. */
		function ArchivedSessions({ useSessions, useWorkspaces, open, unarchiveSession, t }) {
			const list = useSessions((state) => state);
			const workspaces = useWorkspaces((state) => state.items);
			const archivedSessionIds = useWorkspaces((state) => state.archivedSessionIds);
			const [expanded, setExpanded] = (0, react.useState)(false);
			const [restoring, setRestoring] = (0, react.useState)(null);
			const items = (0, react.useMemo)(() => deriveArchivedSessions(list, workspaces, archivedSessionIds), [
				list,
				workspaces,
				archivedSessionIds
			]);
			const now = Date.now();
			const restore = (sessionId) => {
				if (restoring !== null) return;
				setRestoring(sessionId);
				unarchiveSession(sessionId).catch((reason) => {
					console.warn("session restore rejected:", reason);
				}).finally(() => {
					setRestoring(null);
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: ArchivedSessions_module_css_default.archiveSection,
				"aria-label": t("archive.section.aria"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: ArchivedSessions_module_css_default.archiveHeader,
					"aria-expanded": expanded,
					onClick: () => {
						setExpanded((value) => !value);
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconArchiveOutline20, { size: 16 }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ArchivedSessions_module_css_default.archiveHeaderTitle,
							children: t("archive.section", { n: archivedSessionIds.length })
						}),
						expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutline14, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {})
					]
				}), expanded && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ArchivedSessions_module_css_default.archiveList,
					role: "tree",
					"aria-label": t("archive.list.aria"),
					children: [items.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: ArchivedSessions_module_css_default.archiveEmpty,
						children: t("archive.empty")
					}), items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ArchivedSessions_module_css_default.archiveRow,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "treeitem",
							"aria-selected": list.current === item.id,
							className: clsx(ArchivedSessions_module_css_default.archiveOpen, list.current === item.id && ArchivedSessions_module_css_default.archiveSelected),
							title: item.workspacePath,
							onClick: () => {
								open(item.id);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ArchivedSessions_module_css_default.archiveTitle,
								children: item.displayTitle
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: ArchivedSessions_module_css_default.archiveMeta,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.workspaceTitle }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: archivedTimeLabel(item.updatedAt, now, t) })]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: ArchivedSessions_module_css_default.restoreButton,
							"aria-label": t("archive.restore.aria", { name: item.displayTitle }),
							disabled: restoring !== null,
							onClick: () => {
								restore(item.id);
							},
							children: restoring === item.id ? t("archive.restoring") : t("archive.restore")
						})]
					}, item.id))]
				})]
			});
		}
		//#endregion
		//#region src/client/locales.ts
		/** Locale namespace and dictionaries for session archive. */
		/** Namespace key for session archive translations. */
		const LOCALE_NS = "session-archive";
		/** Simplified Chinese dictionary. */
		const zh = {
			"archive.section": "已归档会话 ({n})",
			"archive.section.aria": "已归档会话",
			"archive.list.aria": "已归档会话列表",
			"archive.empty": "暂无已归档会话",
			"archive.restore": "还原",
			"archive.restoring": "还原中…",
			"archive.restore.aria": "还原会话“{name}”"
		};
		/** English dictionary. */
		const en = {
			"archive.section": "Archived ({n})",
			"archive.section.aria": "Archived sessions",
			"archive.list.aria": "Archived sessions list",
			"archive.empty": "No archived sessions",
			"archive.restore": "Restore",
			"archive.restoring": "Restoring…",
			"archive.restore.aria": "Restore session \"{name}\""
		};
		//#endregion
		//#region src/client/index.ts
		/** Required services: slot registry, workspaces, sessions, and locale. */
		const inject = [
			"slots",
			"workspaces",
			"sessions",
			"locale"
		];
		/**
		* Register dictionaries and mount the archive component into sidebar.workspaces.archive.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			ctx.effect(() => {
				const d1 = ctx.locale.register(LOCALE_NS, "zh", zh);
				const d2 = ctx.locale.register(LOCALE_NS, "en", en);
				return () => {
					d2();
					d1();
				};
			}, "ui-session-archive: locales");
			const injected = () => ({
				open: (sessionId) => {
					ctx.sessions.open(sessionId);
				},
				unarchiveSession: async (sessionId) => {
					await ctx.workspaces.unarchiveSession(sessionId);
				},
				t: ctx.locale.bind(LOCALE_NS)
			});
			ctx.slots.inject("sidebar.workspaces.archive", () => ctx.slots.register({
				name: "sidebar.workspaces.archive",
				inject: injected
			}, ArchivedSessions));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map