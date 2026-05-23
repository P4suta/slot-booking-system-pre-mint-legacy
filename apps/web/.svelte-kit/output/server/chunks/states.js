import { G as attr, K as escape_html, c as bind_props, m as stringify, n as onDestroy, o as attr_class } from "./index-server.js";
//#region src/lib/components/Card.svelte
function Card($$renderer, $$props) {
	/** Extra class names appended after `card`, for layout hooks. */
	const { elevated = false, interactive = false, children, class: extraClass = "" } = $$props;
	$$renderer.push(`<div${attr_class(`card ${stringify(extraClass)}`, "svelte-1udyrqm")}${attr("data-elevated", elevated ? "true" : void 0)}${attr("data-interactive", interactive ? "true" : void 0)}>`);
	children($$renderer);
	$$renderer.push(`<!----></div>`);
}
//#endregion
//#region src/lib/components/Dialog.svelte
function Dialog($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, title, onClose, children, actions } = $$props;
		let dialogEl = null;
		onDestroy(() => {
			if (dialogEl?.open === true) dialogEl.close();
		});
		$$renderer.push(`<dialog aria-labelledby="dialog-title" class="svelte-jby388"><header class="svelte-jby388"><h2 id="dialog-title" class="svelte-jby388">${escape_html(title)}</h2> <button type="button" class="close svelte-jby388" aria-label="閉じる">×</button></header> <div class="body svelte-jby388">`);
		children($$renderer);
		$$renderer.push(`<!----></div> `);
		if (actions) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<footer class="svelte-jby388">`);
			actions($$renderer);
			$$renderer.push(`<!----></footer>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></dialog>`);
		bind_props($$props, { open });
	});
}
//#endregion
//#region src/lib/components/modal/ModalHost.svelte
function ModalHost($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/**
		* ModalHost — the rendering side of the `ModalState` ADT (S19 /
		* ADR-0087). The consumer holds a single `State` value (one of the
		* discriminated-union variants in `./states.ts`); this host inspects
		* `state.tag` and either renders nothing (`"none"`) or wraps a
		* `Dialog` and re-renders the children snippet with the *narrowed*
		* state value, so the consumer's `{#if state.tag === "..."}` branches
		* type-check exhaustively.
		*
		* The 2^N modal-flag combinatorial explosion of the pre-refactor
		* pages collapses to N+1 named variants here.
		*/
		let { state, title, onClose, children } = $$props;
		if (state.tag !== "none") {
			$$renderer.push("<!--[0-->");
			Dialog($$renderer, {
				open: true,
				title,
				onClose,
				children: ($$renderer) => {
					if (children) {
						$$renderer.push("<!--[0-->");
						children($$renderer, state);
						$$renderer.push(`<!---->`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]-->`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
//#endregion
//#region src/lib/components/modal/states.ts
var closedCustomer = () => ({ tag: "none" });
var closedStaff = () => ({ tag: "none" });
//#endregion
export { Card as a, Dialog as i, closedStaff as n, ModalHost as r, closedCustomer as t };
