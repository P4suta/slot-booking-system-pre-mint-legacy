import { d as head, n as onDestroy } from "../../chunks/index-server.js";
import "../../chunks/client.js";
import "../../chunks/navigation.js";
import { t as writeLegacyStatus } from "../../chunks/wsStatus.js";
import "../../chunks/api.js";
import "../../chunks/ticketCache.js";
//#region src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let feed;
		onDestroy(() => {
			feed?.close();
			writeLegacyStatus("none");
		});
		head("1uha8ag", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>並ぶ — 整理券</title>`);
			});
		});
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
//#endregion
export { _page as default };
