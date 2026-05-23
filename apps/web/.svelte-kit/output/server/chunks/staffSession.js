import { N as writable } from "./index-server.js";
import "./index-server2.js";
//#region src/lib/staffSession.ts
/**
* Whether a staff token is present in localStorage. The store is
* the canonical signal — `+layout.svelte` reads it to decide
* whether to render the ログアウト button next to the brand link,
* and `/staff/+page.svelte` writes it on login / logout.
*
* Initialised lazily on the client (SSR has no localStorage).
*/
var staffSessionActive = writable(false);
var STAFF_TOKEN_KEY = "queue.staffToken";
var initStaffSession = () => {
	if (typeof window === "undefined") return;
	staffSessionActive.set(window.localStorage.getItem(STAFF_TOKEN_KEY) !== null);
};
var markStaffLoggedIn = () => {
	staffSessionActive.set(true);
};
/**
* Wipe the token, flip the store, and stop pretending we have a
* staff session. Used both by `/staff`'s in-page button and by
* the layout-level logout chip.
*/
var clearStaffSession = () => {
	if (typeof window !== "undefined") window.localStorage.removeItem(STAFF_TOKEN_KEY);
	staffSessionActive.set(false);
};
//#endregion
export { staffSessionActive as i, initStaffSession as n, markStaffLoggedIn as r, clearStaffSession as t };
