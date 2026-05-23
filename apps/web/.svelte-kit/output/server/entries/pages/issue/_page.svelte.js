import { d as head, n as onDestroy } from "../../../chunks/index-server.js";
import "../../../chunks/client.js";
import "../../../chunks/navigation.js";
import { t as writeLegacyStatus } from "../../../chunks/wsStatus.js";
import "../../../chunks/api.js";
import "../../../chunks/ticketCache.js";
import "../../../chunks/Button.js";
import "../../../chunks/Help.js";
import "../../../chunks/PhoneOtpInput.js";
import "../../../chunks/SlotPicker.js";
//#region src/routes/issue/+page.svelte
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
			head("c6e9uk", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>並ぶ — 整理券</title>`);
				});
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
