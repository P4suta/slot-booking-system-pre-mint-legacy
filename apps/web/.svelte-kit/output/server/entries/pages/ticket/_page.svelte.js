import { G as attr, K as escape_html, d as head, l as derived, n as onDestroy, u as ensure_array_like } from "../../../chunks/index-server.js";
import { t as goto } from "../../../chunks/client.js";
import "../../../chunks/navigation.js";
import { C as confirm_cancel_body, S as confirm_reschedule_body, a as helpText, b as notify_permission_question, i as errorMessage, o as loadingState, p as numeral_label, t as writeLegacyStatus, x as reservation_modify_help, y as notify_permission_help } from "../../../chunks/wsStatus.js";
import "../../../chunks/state.js";
import { a as confirmNoCome, d as shopState, i as checkIn, m as ticketByHandle, r as cancelTicket, t as acknowledgeLate, u as rescheduleTicket } from "../../../chunks/api.js";
import { r as shopStateStore, t as isStaffShopState } from "../../../chunks/shopState.svelte.js";
import { a as writeTicketCache, n as isTerminalState, r as purgeTicketCache } from "../../../chunks/ticketCache.js";
import { t as Button } from "../../../chunks/Button.js";
import { n as ErrorCard, t as Help } from "../../../chunks/Help.js";
import { t as SlotPicker } from "../../../chunks/SlotPicker.js";
import { a as Card, r as ModalHost, t as closedCustomer } from "../../../chunks/states.js";
import QRCode from "qrcode";
//#region src/lib/calledAlert.ts
/**
* Customer-side "called" alert (Stage 7 of the slot-booking sprint).
* Fires three foreground signals — chime, vibrate, browser
* notification — the moment the WS-driven `/ticket` refresh observes
* the customer's ticket transitioning into `Called`.
*
* Background push (Service Worker + Web Push + VAPID) is deliberately
* out of scope; that work joins the next sprint's PWA package.
*
* Replay protection: each `Called` event carries a fresh `calledAt`
* Instant. The helper writes the last-notified `calledAt` into
* `localStorage.queue.lastNotifiedCalledAt` so a tab reload while
* the ticket is still in `Called` does not re-fire (the customer
* already heard / saw the call). A staff `Recall → re-Call` cycle
* mints a new `calledAt`, so the second call does fire.
*/
var STORAGE_KEY = "queue.lastNotifiedCalledAt";
var notificationOnWindow = () => {
	if (typeof window === "undefined") return null;
	return window.Notification ?? null;
};
/**
* Two-tone chime synthesised with the Web Audio API — no asset
* dependency. A5 (880Hz) → E6 (1318Hz), 220ms per tone with a
* smoothed amplitude envelope to avoid the click that a hard
* gate would emit. Returns the AudioContext closure so the caller
* can decide when to release the resource (we close after the
* second tone finishes).
*/
var playChime = () => {
	if (typeof window === "undefined") return;
	const w = window;
	const AudioCtor = w.AudioContext ?? w.webkitAudioContext;
	if (AudioCtor === void 0) return;
	const ctx = new AudioCtor();
	ctx.resume().catch(() => {});
	const playTone = (freq, startAt, durationMs) => {
		const o = ctx.createOscillator();
		const g = ctx.createGain();
		o.type = "sine";
		o.frequency.value = freq;
		o.connect(g);
		g.connect(ctx.destination);
		const peak = .25;
		const startTime = ctx.currentTime + startAt;
		const endTime = startTime + durationMs / 1e3;
		g.gain.setValueAtTime(0, startTime);
		g.gain.linearRampToValueAtTime(peak, startTime + .02);
		g.gain.linearRampToValueAtTime(0, endTime);
		o.start(startTime);
		o.stop(endTime);
	};
	playTone(880, 0, 220);
	playTone(1318, .24, 260);
	setTimeout(() => void ctx.close(), 800);
};
var vibratePattern = () => {
	if (typeof navigator === "undefined") return;
	if (!("vibrate" in navigator)) return;
	navigator.vibrate([
		300,
		120,
		300
	]);
};
var showNotification = (displaySeq) => {
	const N = notificationOnWindow();
	if (N === null) return;
	if (N.permission !== "granted") return;
	const title = "呼ばれました";
	const body = `${String(displaySeq)} 番の方、 受付までお越しください`;
	try {
		const n = new N(title, {
			body,
			icon: "/favicon.png",
			tag: "queue-called"
		});
		setTimeout(() => {
			n.close();
		}, 15e3);
	} catch {}
};
var readLastNotifiedAt = () => {
	if (typeof window === "undefined") return null;
	return window.localStorage.getItem(STORAGE_KEY);
};
var writeLastNotifiedAt = (at) => {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORAGE_KEY, at);
};
/**
* Clear the alert memory. Called when the cache is purged
* (terminal state, by-handle 404) so a fresh issue with the same
* device starts with a clean notification slate.
*/
var clearAlertMemory = () => {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(STORAGE_KEY);
};
/**
* Trigger the alert *iff* this is a fresh Called event (= the
* `calledAt` instant differs from the last-notified one). No-op
* when state is not Called, when calledAt is unchanged, or when
* SSR.
*/
var maybeTriggerCalledAlert = (input) => {
	if (input.state !== "Called") return;
	const calledAt = input.calledAt;
	if (calledAt === null || calledAt === void 0) return;
	if (readLastNotifiedAt() === calledAt) return;
	writeLastNotifiedAt(calledAt);
	playChime();
	vibratePattern();
	showNotification(input.displaySeq);
};
//#endregion
//#region src/lib/qr.ts
/**
* Encode the share-safe recovery URL (ADR-0069). The QR points at
* `/recover` with no query string — a recipient scans, lands on the
* form, and must type the handle (kana + last4) themselves. The
* URL no longer carries PII; ADR-0064's "QR = credential" trade-off
* is intentionally retired so the URL bar / browser history stop
* leaking the customer's name and phone digits.
*/
var buildShareRecoveryUrl = (origin) => `${origin}/recover`;
var renderQrToDataUrl = async (text) => QRCode.toDataURL(text, {
	errorCorrectionLevel: "M",
	margin: 1,
	width: 320,
	color: {
		dark: "#1a1a1a",
		light: "#ffffff"
	}
});
//#endregion
//#region src/routes/ticket/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let stored = null;
		let ticket = null;
		let restSnapshot = null;
		const snapshot = derived(() => {
			const v = shopStateStore.value;
			if (v !== null && !isStaffShopState(v)) return v;
			return restSnapshot;
		});
		let qrDataUrl = null;
		let shareUrl = null;
		let error = null;
		let modal = closedCustomer();
		let cancelReason = "";
		let cancelBusy = false;
		let rescheduleNewISO = null;
		let rescheduleBusy = false;
		let rescheduleError = null;
		let graceBusy = false;
		let graceError = null;
		let feedState = "connecting";
		let notificationState = "unsupported";
		let feed;
		let now = Date.now();
		let checkInBusy = false;
		let countdownTick;
		const CHECK_IN_WINDOW_MS = 600 * 1e3;
		const isReservation = derived(() => {
			const t = ticket;
			return t !== null && t.appointmentAt !== null;
		});
		const isActive = derived(() => {
			const t = ticket;
			return t !== null && (t.state === "Waiting" || t.state === "Called");
		});
		const canReschedule = derived(() => isReservation() && isActive());
		const appointmentMs = derived(() => {
			const t = ticket;
			if (t === null || t.appointmentAt === null) return null;
			return Date.parse(t.appointmentAt);
		});
		const minutesUntilAppointment = derived(() => appointmentMs() !== null ? Math.round((appointmentMs() - now) / 6e4) : null);
		const checkInAvailable = derived(() => {
			const t = ticket;
			return appointmentMs() !== null && t !== null && t.state === "Waiting" && t.checkedInAt === null && now >= appointmentMs() - CHECK_IN_WINDOW_MS;
		});
		const alreadyCheckedIn = derived(() => {
			const t = ticket;
			return t !== null && t.checkedInAt !== null;
		});
		const onCheckIn = async () => {
			if (stored === null || ticket === null) return;
			checkInBusy = true;
			const previousCheckedInAt = ticket.checkedInAt;
			ticket = {
				...ticket,
				checkedInAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			try {
				const r = await checkIn(stored.ticketId);
				if (!r.ok) {
					ticket = ticket === null ? null : {
						...ticket,
						checkedInAt: previousCheckedInAt
					};
					error = {
						tag: r.error._tag,
						code: r.error.code,
						message: errorMessage(r.error._tag)
					};
				}
			} finally {
				checkInBusy = false;
			}
		};
		const refresh = async (id) => {
			try {
				const r = await ticketByHandle({
					nameKana: id.nameKana,
					phoneLast4: id.phoneLast4
				});
				if (!r.ok) {
					if (r.error._tag === "TicketNotFound") {
						purgeTicketCache();
						clearAlertMemory();
						await goto("/recover");
						return;
					}
					error = {
						tag: r.error._tag,
						code: r.error.code,
						message: errorMessage(r.error._tag)
					};
					return;
				}
				const t = r.value.ticket;
				ticket = t;
				error = null;
				writeTicketCache({
					ticketId: t.id,
					nameKana: t.nameKana ?? id.nameKana,
					phoneLast4: t.phoneLast4 ?? id.phoneLast4,
					lastKnownState: t.state
				});
				maybeTriggerCalledAlert({
					state: t.state,
					calledAt: "calledAt" in t ? t.calledAt : null,
					displaySeq: t.displaySeq
				});
				if (isTerminalState(t.state)) {
					purgeTicketCache();
					clearAlertMemory();
				}
				const s = await shopState();
				if (s.ok) restSnapshot = s.value;
				const origin = window.location.origin;
				const url = buildShareRecoveryUrl(origin);
				shareUrl = url;
				qrDataUrl = await renderQrToDataUrl(url);
			} catch (e) {
				error = {
					tag: "NetworkError",
					code: "E_NET_FAIL",
					message: e instanceof Error ? e.message : errorMessage("NetworkError")
				};
			}
		};
		const positionInfo = derived(() => {
			const t = ticket;
			const snap = snapshot();
			if (t === null || snap === null) return null;
			if (t.state !== "Waiting") return null;
			const idx = snap.waitingPreview.filter((e) => e.lane === t.lane).findIndex((e) => e.id === t.id);
			return idx >= 0 ? idx : null;
		});
		const flipShowable = derived(() => {
			const t = ticket;
			return t !== null && t.state === "Waiting" && positionInfo() !== null;
		});
		const qrFlipShowable = derived(() => {
			const t = ticket;
			return qrDataUrl !== null && t !== null && t.state === "Waiting" && notificationState === "default";
		});
		const stateLabel = derived(() => {
			if (ticket === null) return "";
			switch (ticket.state) {
				case "Waiting": return "お待ちください";
				case "Called": return "呼ばれました";
				case "Served": return "対応完了";
				case "NoShow": return "キャンセル扱い (時間切れ)";
				case "Cancelled": return "キャンセル済";
			}
		});
		const onCopyUrl = async () => {
			if (shareUrl === null) return;
			try {
				await navigator.clipboard.writeText(shareUrl);
			} catch {}
		};
		const onLateAcknowledge = async (etaMinutes) => {
			if (stored === null) return;
			graceBusy = true;
			graceError = null;
			try {
				const r = await acknowledgeLate(stored.ticketId, {
					nameKana: stored.nameKana,
					phoneLast4: stored.phoneLast4,
					etaMinutes
				});
				if (!r.ok) {
					graceError = {
						tag: r.error._tag,
						code: r.error.code,
						message: errorMessage(r.error._tag)
					};
					return;
				}
				ticket = r.value.ticket;
			} finally {
				graceBusy = false;
			}
		};
		const onNoComeConfirm = async () => {
			if (stored === null) return;
			graceBusy = true;
			graceError = null;
			try {
				const r = await confirmNoCome(stored.ticketId, {
					nameKana: stored.nameKana,
					phoneLast4: stored.phoneLast4
				});
				if (!r.ok) {
					graceError = {
						tag: r.error._tag,
						code: r.error.code,
						message: errorMessage(r.error._tag)
					};
					return;
				}
				ticket = r.value.ticket;
			} finally {
				graceBusy = false;
			}
		};
		const onCancelConfirm = async () => {
			if (stored === null) return;
			cancelBusy = true;
			try {
				const r = await cancelTicket(stored.ticketId, {
					nameKana: stored.nameKana,
					phoneLast4: stored.phoneLast4,
					reason: cancelReason.length > 0 ? cancelReason : "customer-cancel"
				});
				if (!r.ok) {
					error = {
						tag: r.error._tag,
						code: r.error.code,
						message: errorMessage(r.error._tag)
					};
					return;
				}
				ticket = r.value.ticket;
				modal = closedCustomer();
				cancelReason = "";
			} finally {
				cancelBusy = false;
			}
		};
		const openRescheduleDialog = () => {
			if (ticket === null) return;
			rescheduleNewISO = ticket.appointmentAt ?? null;
			rescheduleError = null;
			modal = {
				tag: "reschedulePicker",
				ticketId: ticket.id
			};
		};
		const onRescheduleConfirm = async () => {
			if (stored === null || ticket === null || rescheduleNewISO === null) return;
			rescheduleBusy = true;
			try {
				const r = await rescheduleTicket(stored.ticketId, {
					nameKana: stored.nameKana,
					phoneLast4: stored.phoneLast4,
					newAppointmentAt: rescheduleNewISO
				});
				if (!r.ok) {
					rescheduleError = {
						tag: r.error._tag,
						code: r.error.code,
						message: errorMessage(r.error._tag)
					};
					return;
				}
				ticket = r.value.ticket;
				modal = closedCustomer();
				rescheduleNewISO = null;
			} finally {
				rescheduleBusy = false;
			}
		};
		onDestroy(() => {
			feed?.close();
			writeLegacyStatus("none");
			if (countdownTick !== void 0) clearInterval(countdownTick);
		});
		head("t7lttx", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>ご自分の番号 — 整理券</title>`);
			});
			$$renderer.push(`<meta name="robots" content="noindex"/>`);
		});
		$$renderer.push(`<section class="ticket-page svelte-t7lttx">`);
		if (error !== null) {
			$$renderer.push("<!--[0-->");
			ErrorCard($$renderer, {
				tag: error.tag,
				code: error.code,
				message: error.message,
				retryLabel: "再読み込み",
				onRetry: () => stored !== null && refresh(stored)
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (ticket !== null) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="numeral-hero-wrap svelte-t7lttx"${attr("data-flipped", void 0)}>`);
			if (flipShowable() && positionInfo() !== null) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<button type="button" class="numeral-flip svelte-t7lttx"${attr("aria-label", "前の人数を表示")}><div class="numeral-face numeral-face-front svelte-t7lttx"${attr("data-state", ticket.state)}><span class="numeral-label svelte-t7lttx">${escape_html(numeral_label())}</span> <span class="numeral svelte-t7lttx">${escape_html(ticket.displaySeq)}</span> <span class="state-tag svelte-t7lttx">${escape_html(stateLabel())}</span></div> <div class="numeral-face numeral-face-back svelte-t7lttx"${attr("data-state", ticket.state)}><span class="numeral-label svelte-t7lttx">あなたの前に</span> <span class="numeral svelte-t7lttx">${escape_html(positionInfo())}</span> <span class="state-tag svelte-t7lttx">人 待ち</span></div></button>`);
			} else {
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<div class="numeral-face numeral-face-static svelte-t7lttx"${attr("data-state", ticket.state)}><span class="numeral-label svelte-t7lttx">${escape_html(numeral_label())}</span> <span class="numeral svelte-t7lttx">${escape_html(ticket.displaySeq)}</span> <span class="state-tag svelte-t7lttx">${escape_html(stateLabel())}</span></div>`);
			}
			$$renderer.push(`<!--]--></div> `);
			if (isReservation() && minutesUntilAppointment() !== null) {
				$$renderer.push("<!--[0-->");
				Card($$renderer, {
					class: "appointment-card",
					children: ($$renderer) => {
						$$renderer.push(`<div class="appointment svelte-t7lttx"><span class="appointment-label svelte-t7lttx">予約時刻</span> <span class="appointment-time svelte-t7lttx">${escape_html(ticket.appointmentAt?.slice(11, 16) ?? "")}</span> `);
						if (alreadyCheckedIn()) {
							$$renderer.push("<!--[0-->");
							$$renderer.push(`<span class="appointment-badge badge-arrived svelte-t7lttx">到着済み</span>`);
						} else if (minutesUntilAppointment() > 0) {
							$$renderer.push("<!--[1-->");
							$$renderer.push(`<span class="appointment-countdown svelte-t7lttx">あと ${escape_html(minutesUntilAppointment())} 分</span>`);
						} else {
							$$renderer.push("<!--[-1-->");
							$$renderer.push(`<span class="appointment-countdown overdue svelte-t7lttx">時間です</span>`);
						}
						$$renderer.push(`<!--]--> `);
						if (checkInAvailable() && !alreadyCheckedIn()) {
							$$renderer.push("<!--[0-->");
							Button($$renderer, {
								size: "md",
								fullWidth: true,
								disabled: checkInBusy,
								onclick: onCheckIn,
								children: ($$renderer) => {
									$$renderer.push(`<!---->${escape_html(checkInBusy ? "送信中…" : "到着しました")}`);
								},
								$$slots: { default: true }
							});
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--> `);
						if (canReschedule()) {
							$$renderer.push("<!--[0-->");
							$$renderer.push(`<div class="appointment-action svelte-t7lttx">`);
							Button($$renderer, {
								variant: "secondary",
								size: "md",
								fullWidth: true,
								disabled: feedState !== "open",
								onclick: openRescheduleDialog,
								children: ($$renderer) => {
									$$renderer.push(`<!---->予約時刻を変更`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Help($$renderer, {
								text: helpText("reschedule"),
								label: "予約時刻変更の説明を表示"
							});
							$$renderer.push(`<!----></div> <p class="reservation-modify-help svelte-t7lttx">${escape_html(reservation_modify_help())}</p>`);
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--></div>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (feedState === "reconnecting") {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<p class="banner svelte-t7lttx" role="status" aria-live="polite">${escape_html(loadingState("revalidate"))}</p>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (qrDataUrl !== null) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<div class="qr-card-wrap svelte-t7lttx"${attr("data-flipped", void 0)}>`);
				if (qrFlipShowable()) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<button type="button" class="qr-flip svelte-t7lttx"${attr("aria-label", "通知許可の操作を表示")}><div class="qr-face qr-face-front svelte-t7lttx"><div class="qr svelte-t7lttx"><img${attr("src", qrDataUrl)} alt="QR (別端末で開く用 URL)" class="svelte-t7lttx"/> <div class="qr-help svelte-t7lttx"><p class="svelte-t7lttx">別の端末で開けます。 名前 (カタカナ) と電話末尾を入力して開きます。</p></div></div></div> <div class="qr-face qr-face-back svelte-t7lttx"><div class="notif-opt-in svelte-t7lttx"><p class="notif-msg svelte-t7lttx">${escape_html(notify_permission_question())}</p> <p class="notif-help svelte-t7lttx">${escape_html(notify_permission_help())}</p></div></div></button> <div class="qr-flip-actions svelte-t7lttx">`);
					$$renderer.push("<!--[-1-->");
					Button($$renderer, {
						variant: "secondary",
						size: "md",
						onclick: onCopyUrl,
						children: ($$renderer) => {
							$$renderer.push(`<!---->URL をコピー`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!--]--></div>`);
				} else {
					$$renderer.push("<!--[-1-->");
					$$renderer.push(`<div class="qr-face qr-face-static svelte-t7lttx"><div class="qr svelte-t7lttx"><img${attr("src", qrDataUrl)} alt="QR (別端末で開く用 URL)" class="svelte-t7lttx"/> <div class="qr-help svelte-t7lttx"><p class="svelte-t7lttx">別の端末で開けます。 名前 (カタカナ) と電話末尾を入力して開きます。</p> `);
					Button($$renderer, {
						variant: "secondary",
						size: "md",
						onclick: onCopyUrl,
						children: ($$renderer) => {
							$$renderer.push(`<!---->URL をコピー`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div></div></div>`);
				}
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (ticket.state === "Waiting" || ticket.state === "Called") {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<div class="actions svelte-t7lttx">`);
				Button($$renderer, {
					variant: "ghost",
					size: "md",
					disabled: feedState !== "open",
					onclick: () => {
						if (ticket !== null) modal = {
							tag: "cancelConfirm",
							ticketId: ticket.id
						};
					},
					children: ($$renderer) => {
						$$renderer.push(`<!---->キャンセル`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		} else if (error === null) {
			$$renderer.push("<!--[1-->");
			$$renderer.push(`<p class="loading svelte-t7lttx">${escape_html(loadingState("ticket"))}</p>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		{
			function children($$renderer, state) {
				if (state.tag === "cancelConfirm") {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<p class="svelte-t7lttx">${escape_html(confirm_cancel_body())}</p> <p class="dialog-hint svelte-t7lttx">差し支えなければ理由をお書きください (任意):</p> <textarea rows="2" placeholder="例: 都合がつかなくなった" class="svelte-t7lttx">`);
					const $$body = escape_html(cancelReason);
					if ($$body) $$renderer.push(`${$$body}`);
					$$renderer.push(`</textarea> <div class="modal-actions svelte-t7lttx">`);
					Button($$renderer, {
						variant: "ghost",
						onclick: () => modal = closedCustomer(),
						children: ($$renderer) => {
							$$renderer.push(`<!---->戻る`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> `);
					Button($$renderer, {
						variant: "destructive",
						disabled: cancelBusy,
						onclick: onCancelConfirm,
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(cancelBusy ? "送信中…" : "キャンセル")}`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div>`);
				} else if (state.tag === "reschedulePicker") {
					$$renderer.push("<!--[1-->");
					if (ticket !== null && ticket.appointmentAt !== null && ticket.appointmentAt !== void 0) {
						$$renderer.push("<!--[0-->");
						$$renderer.push(`<p class="reschedule-current svelte-t7lttx">現在の予約時刻: <strong class="svelte-t7lttx">${escape_html(ticket.appointmentAt.slice(11, 16))}</strong></p>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> <p class="reschedule-help svelte-t7lttx">${escape_html(confirm_reschedule_body())}</p> `);
					SlotPicker($$renderer, {
						selectedISO: rescheduleNewISO,
						onSelect: (iso) => {
							rescheduleNewISO = iso;
							rescheduleError = null;
						}
					});
					$$renderer.push(`<!----> `);
					if (rescheduleError !== null) {
						$$renderer.push("<!--[0-->");
						ErrorCard($$renderer, {
							tag: rescheduleError.tag,
							code: rescheduleError.code,
							message: rescheduleError.message
						});
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> <div class="modal-actions svelte-t7lttx">`);
					Button($$renderer, {
						variant: "ghost",
						onclick: () => modal = closedCustomer(),
						children: ($$renderer) => {
							$$renderer.push(`<!---->戻る`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> `);
					Button($$renderer, {
						variant: "primary",
						disabled: rescheduleBusy || rescheduleNewISO === null || rescheduleNewISO === ticket?.appointmentAt,
						onclick: onRescheduleConfirm,
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(rescheduleBusy ? "送信中…" : "この時間に変更する")}`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div>`);
				} else if (state.tag === "lateAcknowledge" || state.tag === "noComeConfirm") {
					$$renderer.push("<!--[2-->");
					$$renderer.push(`<p class="svelte-t7lttx">お声がけしましたが、 ご来店が確認できていません。 どうされますか?</p> `);
					if (ticket !== null && ticket.appointmentAt !== null && ticket.appointmentAt !== void 0) {
						$$renderer.push("<!--[0-->");
						$$renderer.push(`<p class="dialog-hint svelte-t7lttx">「あと N 分で着く」 を選ぶと予約時刻を自動で繰り下げます。</p> <div class="grace-eta-row"><!--[-->`);
						const each_array = ensure_array_like([
							5,
							10,
							30,
							60
						]);
						for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
							let eta = each_array[$$index];
							Button($$renderer, {
								variant: "primary",
								disabled: graceBusy,
								onclick: () => onLateAcknowledge(eta),
								children: ($$renderer) => {
									$$renderer.push(`<!---->あと ${escape_html(eta)} 分`);
								},
								$$slots: { default: true }
							});
						}
						$$renderer.push(`<!--]--></div>`);
					} else {
						$$renderer.push("<!--[-1-->");
						$$renderer.push(`<p class="dialog-hint svelte-t7lttx">「戻る」 を押すと待機列に並び直します。</p> <div class="grace-eta-row">`);
						Button($$renderer, {
							variant: "primary",
							disabled: graceBusy,
							onclick: () => onLateAcknowledge(10),
							children: ($$renderer) => {
								$$renderer.push(`<!---->すぐ戻ります`);
							},
							$$slots: { default: true }
						});
						$$renderer.push(`<!----></div>`);
					}
					$$renderer.push(`<!--]--> `);
					if (graceError !== null) {
						$$renderer.push("<!--[0-->");
						ErrorCard($$renderer, {
							tag: graceError.tag,
							code: graceError.code,
							message: graceError.message
						});
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> <div class="modal-actions svelte-t7lttx">`);
					Button($$renderer, {
						variant: "destructive",
						disabled: graceBusy,
						onclick: onNoComeConfirm,
						children: ($$renderer) => {
							$$renderer.push(`<!---->来られません`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			}
			ModalHost($$renderer, {
				state: modal,
				title: modal.tag === "cancelConfirm" ? "キャンセルしますか?" : modal.tag === "reschedulePicker" ? "予約時刻を変更しますか?" : modal.tag === "lateAcknowledge" || modal.tag === "noComeConfirm" ? "ご来店確認" : modal.tag === "recoveryHelp" ? "整理券を呼び出す" : "",
				onClose: () => {
					if (modal.tag === "lateAcknowledge" || modal.tag === "noComeConfirm") return;
					modal = closedCustomer();
				},
				children,
				$$slots: { default: true }
			});
		}
		$$renderer.push(`<!----></section>`);
	});
}
//#endregion
export { _page as default };
