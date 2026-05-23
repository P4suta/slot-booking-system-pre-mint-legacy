import { G as attr, K as escape_html } from "./index-server.js";
//#region src/lib/components/ErrorCard.svelte
function ErrorCard($$renderer, $$props) {
	/** Domain error tag (`InvalidNameKana`, `PhoneMismatch`, …). */
	/** Domain error tag (`InvalidNameKana`, `PhoneMismatch`, …). */
	/** Error code (`E_VAL_NAME_KANA`, …). */
	/** Customer-facing message (i18n-resolved by the caller). */
	/** Optional retry action label + callback. */
	/** Optional dismiss / cancel action. */
	/** Additional details (form-field-level diagnostics). */
	const { tag, code, message, retryLabel, onRetry, cancelLabel, onCancel, details } = $$props;
	$$renderer.push(`<div class="error-card svelte-xuwnwc" role="alert"><div class="header svelte-xuwnwc"><span class="icon svelte-xuwnwc" aria-hidden="true">!</span> <div class="text svelte-xuwnwc"><strong class="tag svelte-xuwnwc">${escape_html(tag)}</strong> <span class="message svelte-xuwnwc">${escape_html(message)}</span></div></div> `);
	if (details) {
		$$renderer.push("<!--[0-->");
		$$renderer.push(`<div class="details svelte-xuwnwc">`);
		details($$renderer);
		$$renderer.push(`<!----></div>`);
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> `);
	if (code !== void 0) {
		$$renderer.push("<!--[0-->");
		$$renderer.push(`<div class="code svelte-xuwnwc">${escape_html(code)}</div>`);
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> `);
	if (retryLabel !== void 0 || cancelLabel !== void 0) {
		$$renderer.push("<!--[0-->");
		$$renderer.push(`<div class="actions svelte-xuwnwc">`);
		if (cancelLabel !== void 0 && onCancel !== void 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<button type="button" class="btn ghost svelte-xuwnwc">${escape_html(cancelLabel)}</button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (retryLabel !== void 0 && onRetry !== void 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<button type="button" class="btn primary svelte-xuwnwc">${escape_html(retryLabel)}</button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></div>`);
}
//#endregion
//#region src/lib/components/Help.svelte
function Help($$renderer, $$props) {
	let nextId = 0;
	const localId = () => {
		nextId += 1;
		return `help-pop-${String(nextId)}`;
	};
	/**
	* Where the popover anchors against the trigger button. `above`
	* (default) is right for most flow text; `below` is needed when
	* the trigger sits in a column header where there is no room
	* upwards (the staff column header is so close to the top of
	* the page that an above-popover would clip out of the
	* viewport). `start` keeps the popover left-aligned with the
	* trigger so it does not overflow a narrow container.
	*/
	/**
	* Horizontal anchor. `center` keeps the popover centered on
	* the trigger (good in body text); `start` left-aligns it with
	* the trigger column (good in a narrow column header where the
	* centered popover would spill past the right edge).
	*/
	let { text, label = "詳細を表示", placement = "above", align = "center" } = $$props;
	let open = false;
	localId();
	$$renderer.push(`<span class="help-root svelte-1eyj1wx"><button type="button" class="help-trigger svelte-1eyj1wx"${attr("aria-label", label)}${attr("aria-describedby", void 0)}${attr("aria-expanded", open)}>?</button> `);
	$$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></span>`);
}
//#endregion
export { ErrorCard as n, Help as t };
