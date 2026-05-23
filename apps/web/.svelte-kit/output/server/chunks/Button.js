import { s as attributes } from "./index-server.js";
//#region src/lib/components/Button.svelte
function Button($$renderer, $$props) {
	const { variant = "primary", size = "md", fullWidth = false, children, $$slots, $$events, ...rest } = $$props;
	$$renderer.push(`<button${attributes({
		class: "btn",
		"data-variant": variant,
		"data-size": size,
		"data-full-width": fullWidth ? "true" : void 0,
		...rest
	}, "svelte-18sv61c")}>`);
	children($$renderer);
	$$renderer.push(`<!----></button>`);
}
//#endregion
export { Button as t };
