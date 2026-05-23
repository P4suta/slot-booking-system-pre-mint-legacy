import { d as head, n as onDestroy } from "../../../chunks/index-server.js";
import "../../../chunks/client.js";
import "../../../chunks/navigation.js";
import { t as writeLegacyStatus } from "../../../chunks/wsStatus.js";
import "../../../chunks/api.js";
import "../../../chunks/ticketCache.js";
import "../../../chunks/Button.js";
import "../../../chunks/Help.js";
import "../../../chunks/PhoneOtpInput.js";
//#region src/routes/recover/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let feed;
		onDestroy(() => {
			feed?.close();
			writeLegacyStatus("none");
		});
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			head("xjxoc3", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>番号を確認 — 整理券</title>`);
				});
				$$renderer.push(`<meta name="robots" content="noindex"/>`);
			});
			$$renderer.push("<!--[-1-->");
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
