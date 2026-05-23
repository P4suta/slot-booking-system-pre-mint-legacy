import { G as attr, K as escape_html, d as head, l as derived, n as onDestroy, u as ensure_array_like } from "../../../chunks/index-server.js";
import { D as state_called1, E as state_served1, O as state_waiting1, T as state_noshow2, t as writeLegacyStatus, w as state_cancelled1 } from "../../../chunks/wsStatus.js";
import { t as clearStaffSession } from "../../../chunks/staffSession.js";
import { c as markServed, f as staffCancel, l as recall, n as callSpecific, s as markNoShow } from "../../../chunks/api.js";
import { r as shopStateStore, t as isStaffShopState } from "../../../chunks/shopState.svelte.js";
import { t as Button } from "../../../chunks/Button.js";
import { a as Card, i as Dialog, n as closedStaff, r as ModalHost } from "../../../chunks/states.js";
//#region src/lib/components/kanban/descriptors.ts
var COLUMNS = [
	{
		id: "waiting",
		label: "順番待ち",
		source: "waitingPreview",
		tone: "neutral",
		emptyMessage: "順番待ちはいません"
	},
	{
		id: "calling",
		label: "呼び出し中",
		source: "calling",
		tone: "accent",
		emptyMessage: "呼び出し中の順番待ちはいません"
	},
	{
		id: "serving",
		label: "対応中",
		source: "serving",
		tone: "accent",
		emptyMessage: "対応中の順番待ちはいません"
	},
	{
		id: "pendingNoShow",
		label: "未応答待ち",
		source: "pendingNoShow",
		tone: "warning",
		emptyMessage: "未応答待ちの順番待ちはいません"
	},
	{
		id: "terminal",
		label: "履歴",
		source: "terminal",
		tone: "muted",
		emptyMessage: "本日の履歴はまだありません"
	}
];
var entriesFor = (state, column) => state[column.source];
//#endregion
//#region src/lib/components/kanban/TicketCard.svelte
function TicketCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* TicketCard — single ticket card rendered inside a Kanban column
		* (S19 / ADR-0087). The component is a pure projection of a
		* {@link StaffProjectionEntry} plus a {@link ColumnTone} discriminator
		* that drives the visual variant; all mutating intents are funneled
		* through the optional `onAction` callback so the parent page owns
		* the API call and toast / undo wiring.
		*
		* The action set is a function of `entry.state`: the
		* (state, possible-actions) relation is encoded in the switch below
		* rather than as a flag-soup, so adding a new action ⇔ extending the
		* `TicketAction` union + one switch arm.
		*/
		let { entry, tone, onAction } = $$props;
		const laneLabel = {
			walkIn: "通常",
			priority: "優先",
			reservation: "予約"
		};
		const stateLabel = {
			Waiting: "待機中",
			Called: "呼び出し中",
			PendingNoShow: "催促中",
			Served: "対応完了",
			NoShow: "来店なし",
			Cancelled: "キャンセル"
		};
		Card($$renderer, {
			children: ($$renderer) => {
				$$renderer.push(`<div class="ticket-card svelte-x61pgu"${attr("data-tone", tone)}${attr("data-state", entry.state)}${attr("data-ticket-id", entry.id)}><header class="ticket-head svelte-x61pgu"><div class="numeral-block svelte-x61pgu"><span class="block-caption svelte-x61pgu">整理券番号</span> <span class="numeral svelte-x61pgu">${escape_html(entry.displaySeq)}</span></div> <span class="lane-badge svelte-x61pgu"${attr("data-lane", entry.lane)}>${escape_html(laneLabel[entry.lane])}</span></header> <div class="ticket-body svelte-x61pgu"><div class="kana-block svelte-x61pgu"><span class="block-caption svelte-x61pgu">お名前</span> <span class="kana svelte-x61pgu">${escape_html(entry.nameKana)}</span></div> <div class="last4-block svelte-x61pgu"><span class="block-caption svelte-x61pgu">電話末尾</span> <span class="last4 svelte-x61pgu">${escape_html(entry.phoneLast4)}</span></div></div> <footer class="ticket-foot svelte-x61pgu"><span class="state-badge svelte-x61pgu"${attr("data-state", entry.state)}>${escape_html(stateLabel[entry.state])}</span> `);
				if (entry.appointmentAt !== null) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<span class="slot-chip svelte-x61pgu"><span class="slot-chip-label svelte-x61pgu">予約</span> <span class="slot-chip-time svelte-x61pgu">${escape_html(entry.appointmentAt.slice(11, 16))}</span></span>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></footer> `);
				if (onAction !== void 0) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<div class="actions svelte-x61pgu">`);
					if (entry.state === "Waiting") {
						$$renderer.push("<!--[0-->");
						$$renderer.push(`<button type="button" class="action primary svelte-x61pgu">呼び出し</button>`);
					} else if (entry.state === "Called") {
						$$renderer.push("<!--[1-->");
						$$renderer.push(`<button type="button" class="action primary svelte-x61pgu">対応開始</button> <button type="button" class="action svelte-x61pgu">未応答</button> <button type="button" class="action ghost svelte-x61pgu">呼び戻し</button>`);
					} else if (entry.state === "PendingNoShow") {
						$$renderer.push("<!--[2-->");
						$$renderer.push(`<button type="button" class="action danger svelte-x61pgu">キャンセル</button>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
	});
}
//#endregion
//#region src/lib/components/kanban/KanbanColumn.svelte
function KanbanColumn($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* KanbanColumn — renders a single column (header + scrollable card
		* stack) for one {@link ColumnDescriptor} (S19 / ADR-0087). The
		* column is a faithful image of `descriptor`; the parent `<Kanban>`
		* picks the descriptor list and the row of column instances follows.
		*/
		let { column, entries, onAction } = $$props;
		$$renderer.push(`<section class="col svelte-ceg8qx"${attr("data-tone", column.tone)}${attr("data-column-id", column.id)}><header class="col-header svelte-ceg8qx"><h2 class="svelte-ceg8qx">${escape_html(column.label)}</h2> <span class="count svelte-ceg8qx" aria-label="件数">${escape_html(entries.length)}</span></header> <div class="cards svelte-ceg8qx">`);
		if (entries.length === 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<p class="empty svelte-ceg8qx">${escape_html(column.emptyMessage)}</p>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(entries);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let entry = each_array[$$index];
				TicketCard($$renderer, {
					entry,
					tone: column.tone,
					onAction
				});
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div></section>`);
	});
}
//#endregion
//#region src/lib/components/kanban/Kanban.svelte
function Kanban($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* Kanban — the 5-column staff board (S19 / ADR-0087). The component
		* is a fold over the static {@link COLUMNS} descriptor table: each
		* descriptor projects out its entries from the {@link StaffShopState}
		* and renders one {@link KanbanColumn}. Adding / removing /
		* reordering columns ⇔ editing `descriptors.ts`.
		*/
		let { state, onAction } = $$props;
		$$renderer.push(`<div class="kanban svelte-wvfs0f" role="region" aria-label="店舗管理ボード"><!--[-->`);
		const each_array = ensure_array_like(COLUMNS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let column = each_array[$$index];
			KanbanColumn($$renderer, {
				column,
				entries: entriesFor(state, column),
				onAction
			});
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
//#endregion
//#region src/lib/components/Toast.svelte
function Toast($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { message, variant = "info", durationMs = 5e3, undoLabel, onUndo, onDismiss } = $$props;
		let timer = null;
		onDestroy(() => {
			if (timer !== null) clearTimeout(timer);
		});
		$$renderer.push(`<div class="toast svelte-1cpok13"${attr("data-variant", variant)} role="status" aria-live="polite"><span class="message svelte-1cpok13">${escape_html(message)}</span> `);
		if (undoLabel !== void 0 && onUndo !== void 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<button type="button" class="undo svelte-1cpok13">${escape_html(undoLabel)}</button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <button type="button" class="dismiss svelte-1cpok13" aria-label="閉じる">×</button></div>`);
	});
}
//#endregion
//#region src/routes/staff/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* Staff dashboard (S19 / ADR-0087) — the page is a thin shell on
		* top of the component library:
		*
		*   - `<Kanban>` owns the 5-column markup (descriptors.ts table)
		*   - `<ModalHost>` renders the discriminated `StaffModalState`
		*     ADT (states.ts) — one variant per confirm flow, so the
		*     2^N boolean explosion of the pre-refactor page collapses
		*     to N+1 named tags.
		*
		* The page itself only owns: auth (token + login form), the
		* cross-column search Dialog, the toast, the WS feed lifecycle,
		* and the API-call dispatcher. Every column-specific filter /
		* helper that used to live here is gone — the projection from
		* `StaffShopState` to columns is the descriptor table.
		*/
		let token = typeof window === "undefined" ? "" : localStorage.getItem("queue.staffToken") ?? "";
		let authenticated = token.length > 0;
		let busy = false;
		let error = null;
		let feed;
		let modal = closedStaff();
		let searchDialogOpen = false;
		let searchQuery = "";
		let toast = null;
		const stateLabelJa = (s) => {
			switch (s) {
				case "Waiting": return state_waiting1();
				case "Called": return state_called1();
				case "PendingNoShow": return state_called1();
				case "Served": return state_served1();
				case "NoShow": return state_noshow2();
				case "Cancelled": return state_cancelled1();
			}
		};
		const shopState = derived(() => {
			const snap = shopStateStore.value;
			if (snap === null) return null;
			if (!isStaffShopState(snap)) return null;
			return snap;
		});
		const searchHits = derived(() => {
			const q = searchQuery.trim().toLowerCase();
			if (q.length === 0) return [];
			const snap = shopState();
			if (snap === null) return [];
			return [
				...snap.waitingPreview,
				...snap.calling,
				...snap.pendingNoShow,
				...snap.serving,
				...snap.terminal
			].filter((t) => {
				if (String(t.displaySeq) === q) return true;
				if ((t.phoneLast4 ?? "") === q) return true;
				const kana = (t.nameKana ?? "").toLowerCase();
				return kana.length > 0 && kana.includes(q);
			});
		});
		/**
		* Title table for the confirm-modal family. Returns an empty
		* string for `"none"` since `<ModalHost>` does not render
		* anything in that case. The switch is exhaustive over
		* `StaffModalState` so adding a variant fails to compile until
		* the title is supplied.
		*/
		const modalTitle = (state) => {
			switch (state.tag) {
				case "none": return "";
				case "callConfirm": return "呼び出しの確認";
				case "servedConfirm": return "対応完了の確認";
				case "noShowConfirm": return "催促開始の確認";
				case "cancelConfirm": return "キャンセルの確認";
				case "batchCall": return "一括呼び出しの確認";
				case "ticketDetail": return "整理券の詳細";
			}
		};
		async function runAction(label, fn, onSuccess) {
			busy = true;
			error = null;
			try {
				const r = await fn();
				if (!r.ok) {
					error = `${label}: ${r.error._tag} (${r.error.code})`;
					if (r.error._tag === "MissingStaffCapability") {
						onLogout();
						return;
					}
					showToast(`${label} 失敗 (${r.error._tag})`, "danger");
					return;
				}
				onSuccess?.(r.value);
			} catch (e) {
				error = `${label}: ${e instanceof Error ? e.message : String(e)}`;
			} finally {
				busy = false;
			}
		}
		const showToast = (message, variant, undoLabel, onUndo) => {
			toast = {
				message,
				variant,
				undoLabel,
				onUndo
			};
		};
		const onLogout = () => {
			clearStaffSession();
			token = "";
			authenticated = false;
			feed?.close();
			feed = void 0;
			error = null;
			modal = closedStaff();
		};
		const handleKanbanAction = (action, entry) => {
			switch (action) {
				case "call":
					modal = {
						tag: "callConfirm",
						ticketId: entry.id
					};
					return;
				case "served":
					modal = {
						tag: "servedConfirm",
						ticketId: entry.id
					};
					return;
				case "noShow":
					modal = {
						tag: "noShowConfirm",
						ticketId: entry.id
					};
					return;
				case "cancel":
					modal = {
						tag: "cancelConfirm",
						ticketId: entry.id,
						reason: "staff-cancel"
					};
					return;
				case "recall":
					onRecallTicket(entry.id);
					return;
			}
		};
		const onCallSpecific = (ticketId) => runAction("call-specific", () => callSpecific(token, ticketId), (v) => {
			const t = v.ticket;
			showToast(`#${t.displaySeq} を呼び出しました`, "info", "取消", () => onRecallTicket(t.id));
		});
		const onMarkServed = (ticketId) => runAction("mark-served", () => markServed(token, ticketId), () => showToast("対応完了", "success"));
		const onMarkNoShow = (ticketId) => runAction("mark-no-show", () => markNoShow(token, ticketId), () => showToast("催促を開始しました (お客様の応答待ち)", "warning"));
		const onRecallTicket = (ticketId) => runAction("recall", () => recall(token, ticketId), () => showToast("取り消しました", "info"));
		const onStaffCancel = (ticketId, reason) => runAction("cancel", () => staffCancel(token, ticketId, reason), () => showToast("キャンセル", "warning"));
		/**
		* Run the action wired to the open modal, then close it. The
		* switch is exhaustive over `StaffModalState`; adding a variant
		* fails to compile until both the wiring here and the body
		* snippet below are extended.
		*/
		const runConfirmedAction = async (state) => {
			switch (state.tag) {
				case "none": return;
				case "callConfirm":
					await onCallSpecific(state.ticketId);
					break;
				case "servedConfirm":
					await onMarkServed(state.ticketId);
					break;
				case "noShowConfirm":
					await onMarkNoShow(state.ticketId);
					break;
				case "cancelConfirm":
					await onStaffCancel(state.ticketId, state.reason);
					break;
				case "batchCall": break;
				case "ticketDetail": break;
			}
			modal = closedStaff();
		};
		onDestroy(() => {
			feed?.close();
			writeLegacyStatus("none");
		});
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			head("1ylw0ql", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>店舗管理 — 整理券</title>`);
				});
				$$renderer.push(`<meta name="robots" content="noindex"/> `);
				if (authenticated) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<style>html, body { overflow: hidden; }</style>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			});
			if (!authenticated) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<section class="login svelte-1ylw0ql">`);
				Card($$renderer, {
					children: ($$renderer) => {
						$$renderer.push(`<h1 class="svelte-1ylw0ql">担当者ログイン</h1> <form><label class="field svelte-1ylw0ql"><span class="label svelte-1ylw0ql">担当者トークン</span> <input type="password"${attr("value", token)} required="" autocomplete="off" class="svelte-1ylw0ql"/></label> `);
						Button($$renderer, {
							type: "submit",
							size: "lg",
							fullWidth: true,
							children: ($$renderer) => {
								$$renderer.push(`<!---->ログイン`);
							},
							$$slots: { default: true }
						});
						$$renderer.push(`<!----></form>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></section>`);
			} else {
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<div class="staff svelte-1ylw0ql"><button type="button" class="search-toggle svelte-1ylw0ql" aria-label="待機客を検索" title="検索">🔍</button> `);
				if (error !== null) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<p class="error svelte-1ylw0ql" role="alert">${escape_html(error)}</p>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				if (shopState() !== null) {
					$$renderer.push("<!--[0-->");
					Kanban($$renderer, {
						state: shopState(),
						onAction: handleKanbanAction
					});
				} else {
					$$renderer.push("<!--[-1-->");
					$$renderer.push(`<p class="skeleton svelte-1ylw0ql">読み込み中…</p>`);
				}
				$$renderer.push(`<!--]--> `);
				{
					function children($$renderer, state) {
						if (state.tag === "callConfirm") {
							$$renderer.push("<!--[0-->");
							$$renderer.push(`<p>この整理券を呼び出しますか?</p> <div class="modal-actions svelte-1ylw0ql">`);
							Button($$renderer, {
								variant: "ghost",
								onclick: () => modal = closedStaff(),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->閉じる`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Button($$renderer, {
								onclick: () => runConfirmedAction(state),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->呼び出す`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						} else if (state.tag === "servedConfirm") {
							$$renderer.push("<!--[1-->");
							$$renderer.push(`<p>対応完了として記録しますか?</p> <div class="modal-actions svelte-1ylw0ql">`);
							Button($$renderer, {
								variant: "ghost",
								onclick: () => modal = closedStaff(),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->閉じる`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Button($$renderer, {
								onclick: () => runConfirmedAction(state),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->対応完了`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						} else if (state.tag === "noShowConfirm") {
							$$renderer.push("<!--[2-->");
							$$renderer.push(`<p>来店なしとして催促を開始しますか? お客様の応答を待ちます。</p> <div class="modal-actions svelte-1ylw0ql">`);
							Button($$renderer, {
								variant: "ghost",
								onclick: () => modal = closedStaff(),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->閉じる`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Button($$renderer, {
								onclick: () => runConfirmedAction(state),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->催促開始`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						} else if (state.tag === "cancelConfirm") {
							$$renderer.push("<!--[3-->");
							$$renderer.push(`<p>この整理券をキャンセルしますか? 取り消せません。</p> <div class="modal-actions svelte-1ylw0ql">`);
							Button($$renderer, {
								variant: "ghost",
								onclick: () => modal = closedStaff(),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->閉じる`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Button($$renderer, {
								variant: "destructive",
								onclick: () => runConfirmedAction(state),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->キャンセル`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						} else if (state.tag === "batchCall") {
							$$renderer.push("<!--[4-->");
							$$renderer.push(`<p>${escape_html(state.ticketIds.length)} 件を呼び出しますか?</p> <div class="modal-actions svelte-1ylw0ql">`);
							Button($$renderer, {
								variant: "ghost",
								onclick: () => modal = closedStaff(),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->閉じる`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Button($$renderer, {
								onclick: () => runConfirmedAction(state),
								disabled: busy,
								children: ($$renderer) => {
									$$renderer.push(`<!---->呼び出す`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						} else if (state.tag === "ticketDetail") {
							$$renderer.push("<!--[5-->");
							$$renderer.push(`<p>整理券 ID: ${escape_html(state.ticketId)}</p> <div class="modal-actions svelte-1ylw0ql">`);
							Button($$renderer, {
								onclick: () => modal = closedStaff(),
								children: ($$renderer) => {
									$$renderer.push(`<!---->閉じる`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]-->`);
					}
					ModalHost($$renderer, {
						state: modal,
						title: modalTitle(modal),
						onClose: () => modal = closedStaff(),
						children,
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!----> `);
				Dialog($$renderer, {
					title: "待機客を検索",
					onClose: () => {
						searchDialogOpen = false;
						searchQuery = "";
					},
					get open() {
						return searchDialogOpen;
					},
					set open($$value) {
						searchDialogOpen = $$value;
						$$settled = false;
					},
					children: ($$renderer) => {
						$$renderer.push(`<input type="search"${attr("value", searchQuery)} placeholder="名前 (一部) / 末尾4桁 / 受付番号" aria-label="検索キーワード" class="search-input svelte-1ylw0ql"/> `);
						if (searchQuery.trim().length > 0) {
							$$renderer.push("<!--[0-->");
							if (searchHits().length === 0) {
								$$renderer.push("<!--[0-->");
								$$renderer.push(`<p class="search-empty svelte-1ylw0ql">該当する整理券は見つかりませんでした。</p>`);
							} else {
								$$renderer.push("<!--[-1-->");
								$$renderer.push(`<ul class="search-hits svelte-1ylw0ql" role="list"><!--[-->`);
								const each_array = ensure_array_like(searchHits());
								for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
									let t = each_array[$$index];
									$$renderer.push(`<li><button type="button" class="search-hit svelte-1ylw0ql"><span class="hit-displayseq svelte-1ylw0ql">${escape_html(t.displaySeq)}</span> <span class="hit-meta svelte-1ylw0ql"><span class="hit-kana">${escape_html(t.nameKana ?? "")}</span> <span class="hit-last4 svelte-1ylw0ql">${escape_html(t.phoneLast4 ?? "")}</span></span> <span class="state-badge svelte-1ylw0ql"${attr("data-state", t.state)}>${escape_html(stateLabelJa(t.state))}</span></button></li>`);
								}
								$$renderer.push(`<!--]--></ul>`);
							}
							$$renderer.push(`<!--]-->`);
						} else {
							$$renderer.push("<!--[-1-->");
							$$renderer.push(`<p class="search-empty svelte-1ylw0ql">名前・電話末尾 4 桁・受付番号 のいずれかを入力してください。</p>`);
						}
						$$renderer.push(`<!--]-->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				if (toast !== null) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<div class="toast-host svelte-1ylw0ql">`);
					Toast($$renderer, {
						message: toast.message,
						variant: toast.variant,
						undoLabel: toast.undoLabel,
						onUndo: toast.onUndo,
						onDismiss: () => toast = null
					});
					$$renderer.push(`<!----></div>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
export { _page as default };
