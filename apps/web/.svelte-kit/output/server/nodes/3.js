import * as universal from '../entries/pages/dev/inspect/_page.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dev/inspect/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/dev/inspect/+page.ts";
export const imports = ["_app/immutable/nodes/3.BYwBGhJq.js","_app/immutable/chunks/DkkNoM1x.js","_app/immutable/chunks/C_p9MUHq.js","_app/immutable/chunks/CnOmAS7l.js","_app/immutable/chunks/odPIQbtb.js","_app/immutable/chunks/D9FQP20W.js"];
export const stylesheets = ["_app/immutable/assets/3.BlXNTPOV.css"];
export const fonts = [];
