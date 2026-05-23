import { G as attr, K as escape_html, h as unsubscribe_stores, l as derived, p as store_get } from "../../chunks/index-server.js";
import "../../chunks/navigation.js";
import { _ as ws_status_open, c as ws_alert_server_body_staff_prefix, g as ws_status_connecting, h as ws_status_reconnecting, l as ws_alert_server_body, m as ws_status_closed, n as wsStatus, s as ws_alert_server_body_staff_suffix, u as ws_alert_server_title, v as ws_status_label } from "../../chunks/wsStatus.js";
import { i as staffSessionActive } from "../../chunks/staffSession.js";
//#region src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { children } = $$props;
		const wsDescriptor = (state) => {
			if (state === null) return null;
			switch (state.tag) {
				case "open": return {
					text: ws_status_open(),
					tone: "ok"
				};
				case "connecting": return {
					text: ws_status_connecting(),
					tone: "pending"
				};
				case "reconnecting": return {
					text: ws_status_reconnecting(),
					tone: "pending"
				};
				case "closed": return {
					text: ws_status_closed(),
					tone: "error"
				};
			}
		};
		const ws = derived(() => wsDescriptor(store_get($$store_subs ??= {}, "$wsStatus", wsStatus)));
		$$renderer.push(`<header class="svelte-12qhfyh"><nav aria-label="メイン" class="svelte-12qhfyh"><a href="/" class="svelte-12qhfyh">整理券</a> `);
		if (ws() !== null) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<span class="ws-chip svelte-12qhfyh"${attr("data-tone", ws().tone)} role="status" aria-live="polite"><span class="ws-dot svelte-12qhfyh" aria-hidden="true"></span> <span class="ws-text"><span class="ws-label svelte-12qhfyh">${escape_html(ws_status_label())}:</span> <span class="ws-value svelte-12qhfyh">${escape_html(ws().text)}</span></span></span>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></nav> `);
		if (store_get($$store_subs ??= {}, "$staffSessionActive", staffSessionActive)) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<button type="button" class="header-logout svelte-12qhfyh">ログアウト</button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></header> <main class="svelte-12qhfyh">`);
		children($$renderer);
		$$renderer.push(`<!----></main> `);
		if (ws() !== null && ws().tone === "error") {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="ws-alert svelte-12qhfyh" role="alert" aria-live="assertive"><span class="ws-alert-icon svelte-12qhfyh" aria-hidden="true">!</span> <div class="ws-alert-body svelte-12qhfyh">`);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<strong class="svelte-12qhfyh">${escape_html(ws_alert_server_title())}</strong> `);
			if (store_get($$store_subs ??= {}, "$staffSessionActive", staffSessionActive)) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<span>${escape_html(ws_alert_server_body_staff_prefix())}<a href="https://www.cloudflarestatus.com/" target="_blank" rel="noopener noreferrer" class="ws-alert-link svelte-12qhfyh">status.cloudflare.com</a>${escape_html(ws_alert_server_body_staff_suffix())}</span>`);
			} else {
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<span>${escape_html(ws_alert_server_body())}</span>`);
			}
			$$renderer.push(`<!--]-->`);
			$$renderer.push(`<!--]--></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
export { _layout as default };
