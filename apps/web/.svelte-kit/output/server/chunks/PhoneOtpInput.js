import { G as attr, K as escape_html, c as bind_props, l as derived, u as ensure_array_like } from "./index-server.js";
//#region src/lib/components/PhoneOtpInput.svelte
function PhoneOtpInput($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { value = "", label = "電話番号末尾4桁", autocomplete = "off" } = $$props;
		const SLOTS = 4;
		new Array(SLOTS).fill(null);
		/**
		* Re-derive the per-slot digit array from the bound `value`. The
		* parent owns `value`; we keep the four `<input>`s in lockstep
		* with it via this projection. Any non-digit character is dropped
		* (e.g. paste of `1-234` reduces to `1234`).
		*/
		const digits = derived(() => {
			const cleaned = value.replace(/\D/g, "").slice(0, SLOTS);
			return Array.from({ length: SLOTS }, (_, i) => cleaned[i] ?? "");
		});
		$$renderer.push(`<fieldset class="svelte-1yratpr"><legend class="svelte-1yratpr">${escape_html(label)}</legend> <div class="slots svelte-1yratpr"><!--[-->`);
		const each_array = ensure_array_like(digits());
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let digit = each_array[i];
			$$renderer.push(`<input type="tel" inputmode="numeric" pattern="[0-9]" maxlength="1"${attr("autocomplete", i === 0 ? autocomplete : "off")}${attr("value", digit)}${attr("aria-label", `末尾4桁の${i + 1}桁目`)} class="svelte-1yratpr"/>`);
		}
		$$renderer.push(`<!--]--></div></fieldset>`);
		bind_props($$props, { value });
	});
}
//#endregion
export { PhoneOtpInput as t };
