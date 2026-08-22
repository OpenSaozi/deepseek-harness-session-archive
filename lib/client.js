window.__ModuleLoader__.load({
	id: "@deepseek-ai/dsh-client-ui-session-archive",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_runtime_client = require("@deepseek-ai/dsh-client-runtime/client");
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
		const css = ".Uy1_ZG_archiveAction{width:100%;height:32px;color:var(--dsw-alias-label-secondary);cursor:pointer;text-align:left;background:0 0;border:none;border-radius:6px;align-items:center;gap:8px;padding:0 8px;font-size:12px;display:flex}.Uy1_ZG_archiveAction:hover{background:var(--dsw-alias-interactive-bg-hover)}.Uy1_ZG_archiveActionOpen{background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-brand)}.Uy1_ZG_archiveActionRail{justify-content:center;width:32px;padding:0}.Uy1_ZG_archiveActionLabel{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.Uy1_ZG_archiveActionBadge{background:var(--dsw-alias-interactive-bg-hover);min-width:18px;height:18px;color:var(--dsw-alias-label-tertiary);text-align:center;font-variant-numeric:tabular-nums;border-radius:9px;flex:none;padding:0 5px;font-size:10px;line-height:18px}.Uy1_ZG_archivePanel{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;flex-direction:column;width:288px;display:flex;position:absolute;overflow:hidden;box-shadow:0 10px 32px #0000002e,0 2px 8px #0000001a}.Uy1_ZG_archivePanelHead{border-bottom:1px solid var(--dsw-alias-border-l2);height:36px;color:var(--dsw-alias-label-secondary);cursor:grab;user-select:none;touch-action:none;flex:none;align-items:center;gap:8px;padding:0 6px 0 10px;display:flex}.Uy1_ZG_archivePanelHead:active{cursor:grabbing}.Uy1_ZG_archivePanelTitle{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;font-size:12px;font-weight:500;overflow:hidden}.Uy1_ZG_archivePanelClose{width:24px;height:24px;color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;border-radius:6px;flex:none;place-items:center;display:grid}.Uy1_ZG_archivePanelClose:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}.Uy1_ZG_archivePanelFoot{border-top:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary);flex:none;padding:6px 10px;font-size:10px}.Uy1_ZG_archiveList{max-height:288px;padding:4px;overflow-y:auto}.Uy1_ZG_archiveOpen{width:100%;min-height:42px;color:var(--dsw-alias-label-secondary);cursor:pointer;text-align:left;background:0 0;border:none;border-radius:8px;flex-direction:column;justify-content:center;gap:2px;padding:4px 6px;display:flex}.Uy1_ZG_archiveOpen:hover{background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 72%, transparent)}.Uy1_ZG_archiveSelected{background:var(--dsw-alias-interactive-bg-hover)}.Uy1_ZG_archiveTitle{text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:12px;line-height:17px;overflow:hidden}.Uy1_ZG_archiveMeta{color:var(--dsw-alias-label-tertiary);justify-content:space-between;gap:8px;font-size:10px;line-height:14px;display:flex}.Uy1_ZG_archiveMeta>span{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.Uy1_ZG_archiveEmpty{color:var(--dsw-alias-label-tertiary);text-align:center;padding:12px 8px;font-size:11px}";
		const tagId = "@deepseek-ai/dsh-client-ui-session-archive/ArchivedSessions.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-client-ui-session-archive";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ArchivedSessions_module_css_default = {
			"archiveAction": "Uy1_ZG_archiveAction",
			"archiveActionBadge": "Uy1_ZG_archiveActionBadge",
			"archiveActionLabel": "Uy1_ZG_archiveActionLabel",
			"archiveActionOpen": "Uy1_ZG_archiveActionOpen",
			"archiveActionRail": "Uy1_ZG_archiveActionRail",
			"archiveEmpty": "Uy1_ZG_archiveEmpty",
			"archiveList": "Uy1_ZG_archiveList",
			"archiveMeta": "Uy1_ZG_archiveMeta",
			"archiveOpen": "Uy1_ZG_archiveOpen",
			"archivePanel": "Uy1_ZG_archivePanel",
			"archivePanelClose": "Uy1_ZG_archivePanelClose",
			"archivePanelFoot": "Uy1_ZG_archivePanelFoot",
			"archivePanelHead": "Uy1_ZG_archivePanelHead",
			"archivePanelTitle": "Uy1_ZG_archivePanelTitle",
			"archiveSelected": "Uy1_ZG_archiveSelected",
			"archiveTitle": "Uy1_ZG_archiveTitle"
		};
		//#endregion
		//#region src/client/ArchivedSessions.tsx
		/** Archived sessions list body, rendered inside the overlay panel. */
		/** Format relative time for display in archived rows. */
		function archivedTimeLabel(updatedAt, now, t) {
			const { unit, n } = relativeTime(updatedAt, now);
			return unit === "now" ? t("time.now") || "刚刚" : t(`time.${unit}`, { n }) || `${n} ${unit}`;
		}
		/** Scrollable list of archived sessions; a row opens its session. */
		function ArchivedSessions({ useSessions, useWorkspaces, open, t }) {
			const list = useSessions((state) => state);
			const workspaces = useWorkspaces((state) => state.items);
			const archivedSessionIds = useWorkspaces((state) => state.archivedSessionIds);
			const items = (0, react.useMemo)(() => deriveArchivedSessions(list, workspaces, archivedSessionIds), [
				list,
				workspaces,
				archivedSessionIds
			]);
			const now = Date.now();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ArchivedSessions_module_css_default.archiveList,
				role: "tree",
				"aria-label": t("archive.list.aria"),
				children: [items.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: ArchivedSessions_module_css_default.archiveEmpty,
					children: t("archive.empty")
				}), items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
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
				}, item.id))]
			});
		}
		//#endregion
		//#region src/client/ArchivePanel.tsx
		/** Draggable overlay panel holding the archived-session list. */
		/** Default placement when the panel has never been dragged. */
		const DEFAULT_PLACEMENT = {
			x: 268,
			y: 96
		};
		/** Keep the panel's top-left inside the overlay layer by this margin. */
		const EDGE_MARGIN = 8;
		/**
		* Build the overlay panel: a header that drags, a close control, and the list.
		*
		* The panel stays open until closed. The shell's overlay layer is
		* `pointer-events: none` with `auto` on its children, so a click anywhere else
		* never reaches this component and cannot dismiss it — persistence is the
		* layer's own default rather than behaviour added here.
		* @param deps - panel store, session opener, and translator.
		* @returns the seat component for `shell.overlay`.
		*/
		function createArchivePanel({ store, open, t }) {
			return function ArchivePanel({ useSessions, useWorkspaces }) {
				const state = (0, react.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
				const ref = (0, react.useRef)(null);
				const drag = (0, react.useRef)(null);
				const onPointerDown = (0, react.useCallback)((event) => {
					const node = ref.current;
					if (!node || event.button !== 0) return;
					const box = node.getBoundingClientRect();
					drag.current = {
						dx: event.clientX - box.left,
						dy: event.clientY - box.top
					};
					event.currentTarget.setPointerCapture(event.pointerId);
				}, []);
				const onPointerMove = (0, react.useCallback)((event) => {
					const held = drag.current;
					const node = ref.current;
					const layer = node?.offsetParent?.getBoundingClientRect();
					if (!held || !node || !layer) return;
					const maxX = Math.max(layer.width - node.offsetWidth - EDGE_MARGIN, EDGE_MARGIN);
					const maxY = Math.max(layer.height - node.offsetHeight - EDGE_MARGIN, EDGE_MARGIN);
					const x = Math.min(Math.max(event.clientX - layer.left - held.dx, EDGE_MARGIN), maxX);
					const y = Math.min(Math.max(event.clientY - layer.top - held.dy, EDGE_MARGIN), maxY);
					store.update((draft) => {
						draft.placement = {
							x,
							y
						};
					});
				}, []);
				const onPointerUp = (0, react.useCallback)(() => {
					drag.current = null;
				}, []);
				if (!state.open) return null;
				const place = state.placement ?? DEFAULT_PLACEMENT;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref,
					className: ArchivedSessions_module_css_default.archivePanel,
					style: {
						left: `${place.x}px`,
						top: `${place.y}px`
					},
					role: "dialog",
					"aria-label": t("archive.section.aria"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ArchivedSessions_module_css_default.archivePanelHead,
							onPointerDown,
							onPointerMove,
							onPointerUp,
							onPointerCancel: onPointerUp,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconArchiveOutline20, { size: 16 }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ArchivedSessions_module_css_default.archivePanelTitle,
									children: t("archive.section.aria")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ArchivedSessions_module_css_default.archivePanelClose,
									"aria-label": t("archive.close"),
									onPointerDown: (event) => {
										event.stopPropagation();
									},
									onClick: () => {
										store.update((draft) => {
											draft.open = false;
										});
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCloseOutline16, {})
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArchivedSessions, {
							useSessions,
							useWorkspaces,
							open,
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: ArchivedSessions_module_css_default.archivePanelFoot,
							children: t("archive.foot.hint")
						})
					]
				});
			};
		}
		//#endregion
		//#region src/client/ArchiveButton.tsx
		/** Sidebar footer action that toggles the archived-session panel. */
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
		function createArchiveButton({ store, t }) {
			return function ArchiveButton({ wide, useWorkspaces }) {
				const count = useWorkspaces((state) => state.archivedSessionIds.length);
				const open = (0, react.useSyncExternalStore)(store.subscribe, () => store.getSnapshot().open, () => store.getSnapshot().open);
				if (count === 0 && !open) return null;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: clsx(ArchivedSessions_module_css_default.archiveAction, open && ArchivedSessions_module_css_default.archiveActionOpen, !wide && ArchivedSessions_module_css_default.archiveActionRail),
					"aria-pressed": open,
					"aria-label": t("archive.section", { n: count }),
					title: t("archive.section", { n: count }),
					onClick: () => {
						store.update((draft) => {
							draft.open = !draft.open;
						});
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconArchiveOutline20, { size: 16 }),
						wide && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ArchivedSessions_module_css_default.archiveActionLabel,
							children: t("archive.section.aria")
						}),
						wide && count > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ArchivedSessions_module_css_default.archiveActionBadge,
							children: count
						})
					]
				});
			};
		}
		//#endregion
		//#region src/client/store.ts
		/** Panel presentation state shared by the footer action and the overlay panel. */
		/** Initial state: closed, unplaced. */
		const INITIAL = {
			open: false,
			placement: null
		};
		/**
		* Create the panel store.
		*
		* Persisted under a package-local name so the panel reopens where the user left
		* it. The store carries presentation only — the archive set itself always comes
		* from `ctx.workspaces`, so a stale persisted value can never contradict Host
		* truth.
		* @returns a snapshot store over the panel's presentation state.
		*/
		function createArchivePanelStore() {
			return (0, _deepseek_ai_dsh_client_runtime_client.createSnapshotStore)(INITIAL, { persist: { name: "dsh-session-archive/panel" } });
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
			"archive.close": "关闭已归档会话面板",
			"archive.foot.hint": "点一条打开该会话 · 拖动标题栏可移动"
		};
		/** English dictionary. */
		const en = {
			"archive.section": "Archived ({n})",
			"archive.section.aria": "Archived sessions",
			"archive.list.aria": "Archived sessions list",
			"archive.empty": "No archived sessions",
			"archive.close": "Close archived sessions panel",
			"archive.foot.hint": "Click a row to open it · drag the header to move"
		};
		//#endregion
		//#region src/client/index.ts
		/** Registrant identity for both list seats. */
		const SEAT_ID = "session-archive";
		/** Required services: slot registry, sessions, and locale. */
		const inject = [
			"slots",
			"sessions",
			"locale"
		];
		/**
		* Register dictionaries, then mount the footer action and the overlay panel.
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
			const store = createArchivePanelStore();
			const t = ctx.locale.bind(LOCALE_NS);
			const openSession = (sessionId) => {
				ctx.sessions.open(sessionId);
			};
			ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: SEAT_ID
			}, createArchiveButton({
				store,
				t
			})));
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: SEAT_ID
			}, createArchivePanel({
				store,
				open: openSession,
				t
			})));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map