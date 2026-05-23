import { K as escape_html, d as head, l as derived } from "../../chunks/index-server.js";
import { t as page } from "../../chunks/state.js";
//#region src/routes/+error.svelte
function _error($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* Root error boundary (Stage 24 / ADR-0094).
		*
		* Rendered by SvelteKit whenever a `+page.svelte` / `+layout.svelte`
		* load function or lifecycle throws past the route boundary, and
		* for every 4xx/5xx status produced by `handleError` (`hooks.client.ts`
		* / `hooks.server.ts`). Shows a sanitized user message plus the
		* trace id the customer can quote back to support — the upstream
		* structured-log surface (`SvelteKitSsrError` / `ClientReport`)
		* carries the same id so the operator can pivot from the trace to
		* the root cause.
		*/
		const error = derived(() => page.error);
		const status = derived(() => page.status);
		const traceId = derived(() => error()?.traceId);
		head("1j96wlh", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>エラー</title>`);
			});
		});
		$$renderer.push(`<div class="error-page svelte-1j96wlh"><div class="card svelte-1j96wlh"><div class="status svelte-1j96wlh">エラー ${escape_html(status())}</div> <h1 class="svelte-1j96wlh">${escape_html(error()?.message ?? "予期しないエラーが発生しました。")}</h1> `);
		if (traceId() !== void 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<p class="trace svelte-1j96wlh">お問い合わせの際は次の ID をお伝えください: <code class="svelte-1j96wlh">${escape_html(traceId())}</code></p>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <p class="actions svelte-1j96wlh"><a href="/" class="svelte-1j96wlh">トップへ戻る</a></p></div></div>`);
	});
}
//#endregion
export { _error as default };
