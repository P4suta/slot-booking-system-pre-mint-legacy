import { G as attr, K as escape_html, et as run, l as derived, o as attr_class, u as ensure_array_like } from "./index-server.js";
import { r as emptyState } from "./wsStatus.js";
import "./api.js";
//#region src/lib/slotTime.ts
function dateOffsetIso(days, now = /* @__PURE__ */ new Date()) {
	const d = new Date(now);
	d.setDate(d.getDate() + days);
	return formatDate(d);
}
function formatDate(d) {
	return `${String(d.getFullYear()).padStart(4, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function labelOfBucket(bucketId, granularity) {
	const minutes = bucketId * granularity;
	return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}
function parseSlotInstant(iso, granularity) {
	if (iso === null || iso === void 0) return null;
	const ms = Date.parse(iso);
	if (Number.isNaN(ms)) return null;
	const wallMs = ms + 540 * 6e4;
	const d = new Date(wallMs);
	const date = `${String(d.getUTCFullYear()).padStart(4, "0")}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
	const minutes = d.getUTCHours() * 60 + d.getUTCMinutes();
	if (minutes % granularity !== 0) return null;
	return {
		date,
		bucketId: minutes / granularity
	};
}
function defaultDateTabs(now = /* @__PURE__ */ new Date()) {
	return [
		{
			iso: dateOffsetIso(0, now),
			label: "今日"
		},
		{
			iso: dateOffsetIso(1, now),
			label: "明日"
		},
		{
			iso: dateOffsetIso(2, now),
			label: "明後日"
		}
	];
}
//#endregion
//#region src/lib/components/SlotPicker.svelte
function SlotPicker($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { selectedISO = null, onSelect, granularity = 30, enabled = true } = $$props;
		const dateTabs = defaultDateTabs();
		let selectedDate = run(() => parseSlotInstant(selectedISO, granularity)?.date ?? dateTabs[0].iso);
		let slots = [];
		const parsedSelection = derived(() => parseSlotInstant(selectedISO, granularity));
		const slotsForDate = (date) => slots.filter((s) => s.date === date && s.granularity === granularity);
		const isHighlighted = (date, bucketId) => parsedSelection() !== null && parsedSelection().date === date && parsedSelection().bucketId === bucketId;
		$$renderer.push(`<div class="date-tabs svelte-12a0oym" role="tablist"><!--[-->`);
		const each_array = ensure_array_like(dateTabs);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let tab = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class("date-tab svelte-12a0oym", void 0, { "active": selectedDate === tab.iso })} role="tab"${attr("aria-selected", selectedDate === tab.iso)}>${escape_html(tab.label)}</button>`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (slotsForDate(selectedDate).length === 0) {
			$$renderer.push("<!--[1-->");
			$$renderer.push(`<p class="empty svelte-12a0oym">${escape_html(emptyState("slotPicker"))}</p>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<div class="slot-grid svelte-12a0oym"><!--[-->`);
			const each_array_1 = ensure_array_like(slotsForDate(selectedDate));
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let slot = each_array_1[$$index_1];
				$$renderer.push(`<button type="button"${attr_class("slot-cell svelte-12a0oym", void 0, {
					"selected": isHighlighted(slot.date, slot.bucketId),
					"full": slot.available === 0
				})}${attr("disabled", slot.available === 0, true)}${attr("aria-label", slot.available === 0 ? `${labelOfBucket(slot.bucketId, granularity)} 満席` : `${labelOfBucket(slot.bucketId, granularity)} 残り ${slot.available} 枠`)}><span class="slot-time svelte-12a0oym">${escape_html(labelOfBucket(slot.bucketId, granularity))}</span> <span class="slot-meta svelte-12a0oym">${escape_html(slot.available === 0 ? "満席" : `残${slot.available}`)}</span></button>`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]-->`);
	});
}
//#endregion
export { SlotPicker as t };
