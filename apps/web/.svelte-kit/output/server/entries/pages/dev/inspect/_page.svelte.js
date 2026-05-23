import { K as escape_html, d as head, l as derived, m as stringify, o as attr_class, u as ensure_array_like } from "../../../../chunks/index-server.js";
import { r as shopStateStore } from "../../../../chunks/shopState.svelte.js";
var devLogStream = {
	entries: [],
	status: "closed"
};
//#endregion
//#region src/lib/dev/devInspectorState.svelte.ts
var devInspectorState = { selection: null };
//#endregion
//#region src/routes/dev/inspect/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* /dev/inspect — 4-pane observability surface (Stage 23 /
		* ADR-0092).
		*
		* Live cross-section of every signal the obs sprint added:
		*
		*   Ring   : client obsBus snapshot (every DevEvent emitted in
		*            this session, FetchStart/End/Error, WsFrame*, etc.)
		*   Stream : server structured-log relay over WS (HttpRequest,
		*            HttpEnvelope, ClientReport, AlarmSweep)
		*   State  : current `shopStateStore.value` projection
		*   Detail : full JSON of whichever row is selected in any pane
		*
		* Build-time gated through `+page.ts` (loaded only in `vite
		* dev`); runtime gated through `IS_DEV === "1"` on the server
		* route. Both gates fail-closed independently.
		*/
		let ringSnapshot = [];
		const formatTime = (ms) => new Date(ms).toISOString().slice(11, 23);
		const ringSummary = (event) => {
			switch (event.kind) {
				case "FetchStart":
				case "FetchEnd":
				case "FetchError": return `${event.method} ${event.path}`;
				case "FetchTimeout": return `${event.method} ${event.path} (timeout ${String(event.timeoutMs)}ms)`;
				case "WsFrameIn": return `${event.capability}/${event.frameKind} (${String(event.bytes)}b)`;
				case "WsClose": return `code=${String(event.code)} ${event.reason}`;
				case "WsError": return event.reason;
				case "StoreMutation": return `${event.store}: ${event.summary}`;
				case "UncaughtError": return event.message;
				case "Lifecycle": return `${event.phase}: ${event.route}`;
				case "WsOpen": return "";
			}
		};
		const detail = derived(() => {
			const sel = devInspectorState.selection;
			if (sel === null) return null;
			if (sel.tag === "ring") return ringSnapshot[sel.index] ?? null;
			if (sel.tag === "stream") {
				const entry = devLogStream.entries[sel.index];
				if (entry === void 0) return null;
				try {
					return {
						...entry,
						parsed: JSON.parse(entry.line)
					};
				} catch {
					return entry;
				}
			}
			return shopStateStore.value;
		});
		const selectionLabel = derived(() => {
			const sel = devInspectorState.selection;
			if (sel === null) return "—";
			if (sel.tag === "ring") return `Ring[${String(sel.index)}]`;
			if (sel.tag === "stream") return `Stream[${String(sel.index)}]`;
			return "State (live projection)";
		});
		const streamStatusLabel = derived(() => {
			switch (devLogStream.status) {
				case "connecting": return "接続中…";
				case "open": return "接続中";
				case "closed": return "切断";
			}
		});
		const streamPreview = (entry) => entry.line.length > 100 ? `${entry.line.slice(0, 100)}…` : entry.line;
		const isRingSelected = (index) => {
			const sel = devInspectorState.selection;
			return sel !== null && sel.tag === "ring" && sel.index === index;
		};
		const isStreamSelected = (index) => {
			const sel = devInspectorState.selection;
			return sel !== null && sel.tag === "stream" && sel.index === index;
		};
		const isStateSelected = derived(() => devInspectorState.selection?.tag === "state");
		head("g4f1cr", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Dev Inspector</title>`);
			});
		});
		$$renderer.push(`<div class="inspect svelte-g4f1cr"><header class="inspect-head svelte-g4f1cr"><h1 class="svelte-g4f1cr">Dev Inspector</h1> <p class="hint svelte-g4f1cr">Build <code class="svelte-g4f1cr">vite dev</code> + server <code class="svelte-g4f1cr">IS_DEV=1</code> 限定。
      Ring / Stream / State / Detail を 1 画面で観察。</p></header> <div class="grid svelte-g4f1cr"><section class="pane svelte-g4f1cr" aria-label="Ring (client obsBus)"><header class="svelte-g4f1cr"><h2 class="svelte-g4f1cr">Ring</h2> <span class="count svelte-g4f1cr">${escape_html(ringSnapshot.length)} events</span></header> <ul class="rows svelte-g4f1cr">`);
		const each_array = ensure_array_like(ringSnapshot);
		if (each_array.length !== 0) {
			$$renderer.push("<!--[-->");
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let event = each_array[i];
				$$renderer.push(`<li><button type="button"${attr_class(`row severity-${stringify(event.severity)}`, "svelte-g4f1cr", { "selected": isRingSelected(i) })}><time class="svelte-g4f1cr">${escape_html(formatTime(event.at))}</time> <span class="kind svelte-g4f1cr">${escape_html(event.kind)}</span> <span class="severity svelte-g4f1cr">${escape_html(event.severity)}</span> <span class="summary svelte-g4f1cr">${escape_html(ringSummary(event))}</span></button></li>`);
			}
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push(`<li class="empty svelte-g4f1cr">No events yet.</li>`);
		}
		$$renderer.push(`<!--]--></ul></section> <section class="pane svelte-g4f1cr" aria-label="Stream (server log relay)"><header class="svelte-g4f1cr"><h2 class="svelte-g4f1cr">Stream</h2> <span${attr_class(`status status-${stringify(devLogStream.status)}`, "svelte-g4f1cr")}>${escape_html(streamStatusLabel())}</span> <span class="count svelte-g4f1cr">${escape_html(devLogStream.entries.length)} lines</span></header> <ul class="rows svelte-g4f1cr">`);
		const each_array_1 = ensure_array_like(devLogStream.entries);
		if (each_array_1.length !== 0) {
			$$renderer.push("<!--[-->");
			for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
				let entry = each_array_1[i];
				$$renderer.push(`<li><button type="button"${attr_class(`row level-${stringify(entry.level)}`, "svelte-g4f1cr", { "selected": isStreamSelected(i) })}><time class="svelte-g4f1cr">${escape_html(formatTime(entry.emittedAt))}</time> <span class="level svelte-g4f1cr">${escape_html(entry.level)}</span> <span class="summary svelte-g4f1cr">${escape_html(streamPreview(entry))}</span></button></li>`);
			}
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push(`<li class="empty svelte-g4f1cr">No log lines yet — make a request.</li>`);
		}
		$$renderer.push(`<!--]--></ul></section> <section class="pane state-pane svelte-g4f1cr" aria-label="State (live projection)"><header class="svelte-g4f1cr"><h2 class="svelte-g4f1cr">State</h2> <button type="button"${attr_class("show-state svelte-g4f1cr", void 0, { "selected": isStateSelected() })}>Show full state</button></header> <div class="state-summary svelte-g4f1cr">`);
		if (shopStateStore.value === null) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<em>No projection yet — waiting for WS snapshot.</em>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<pre class="svelte-g4f1cr">${escape_html(JSON.stringify(shopStateStore.value, null, 2).slice(0, 800))}${escape_html(JSON.stringify(shopStateStore.value, null, 2).length > 800 ? "\n…" : "")}</pre>`);
		}
		$$renderer.push(`<!--]--></div></section> <section class="pane detail-pane svelte-g4f1cr" aria-label="Detail"><header class="svelte-g4f1cr"><h2 class="svelte-g4f1cr">Detail</h2> <span class="selection svelte-g4f1cr">${escape_html(selectionLabel())}</span></header> <div class="detail-body svelte-g4f1cr">`);
		if (detail() === null) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<em>Select an entry from any pane.</em>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<pre class="svelte-g4f1cr">${escape_html(JSON.stringify(detail(), null, 2))}</pre>`);
		}
		$$renderer.push(`<!--]--></div></section></div></div>`);
	});
}
//#endregion
export { _page as default };
