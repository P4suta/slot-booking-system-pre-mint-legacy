import { t as generateTraceId } from "./traceId.js";
import { i as obsBus, n as setShopState } from "./shopState.svelte.js";
//#region ../../packages/core/dist/projection/shopState.js
var applyArrayDelta = (prev, delta) => {
	const removed = new Set(delta.removed ?? []);
	const updatedById = new Map((delta.updated ?? []).map((t) => [t.id, t]));
	const merged = [];
	for (const t of prev) {
		if (removed.has(t.id)) continue;
		merged.push(updatedById.get(t.id) ?? t);
	}
	for (const t of delta.added ?? []) merged.push(t);
	merged.sort((a, b) => a.displaySeq - b.displaySeq);
	return merged;
};
/**
* Apply a delta to a snapshot. Returns a new ShopState with the
* delta merged in. Idempotent: applying an empty delta returns a
* structurally-equal snapshot. Used by the web client to advance
* its local mirror, and by core property tests to pin
* `applyDelta(prev, computeDelta(prev, next)) ≡ next`.
*/
var applyShopStateDelta = (snap, delta) => ({
	v: 6,
	waitingCount: delta.waitingCount ?? snap.waitingCount,
	callableNowCount: delta.callableNowCount ?? snap.callableNowCount,
	laneCounts: delta.laneCounts ?? snap.laneCounts,
	nextReservationDeadline: delta.nextReservationDeadline === void 0 ? snap.nextReservationDeadline : delta.nextReservationDeadline,
	calling: delta.calling === void 0 ? snap.calling : applyArrayDelta(snap.calling, delta.calling),
	serving: delta.serving === void 0 ? snap.serving : applyArrayDelta(snap.serving, delta.serving),
	pendingNoShow: delta.pendingNoShow === void 0 ? snap.pendingNoShow : applyArrayDelta(snap.pendingNoShow, delta.pendingNoShow),
	waitingPreview: delta.waitingPreview === void 0 ? snap.waitingPreview : applyArrayDelta(snap.waitingPreview, delta.waitingPreview)
});
var applyStaffArrayDelta = (prev, delta) => {
	const removed = new Set(delta.removed ?? []);
	const updatedById = new Map((delta.updated ?? []).map((t) => [t.id, t]));
	const merged = [];
	for (const t of prev) {
		if (removed.has(t.id)) continue;
		merged.push(updatedById.get(t.id) ?? t);
	}
	for (const t of delta.added ?? []) merged.push(t);
	merged.sort((a, b) => a.displaySeq - b.displaySeq);
	return merged;
};
var applyStaffShopStateDelta = (snap, delta) => ({
	v: 6,
	waitingCount: delta.waitingCount ?? snap.waitingCount,
	callableNowCount: delta.callableNowCount ?? snap.callableNowCount,
	laneCounts: delta.laneCounts ?? snap.laneCounts,
	nextReservationDeadline: delta.nextReservationDeadline === void 0 ? snap.nextReservationDeadline : delta.nextReservationDeadline,
	calling: delta.calling === void 0 ? snap.calling : applyStaffArrayDelta(snap.calling, delta.calling),
	serving: delta.serving === void 0 ? snap.serving : applyStaffArrayDelta(snap.serving, delta.serving),
	pendingNoShow: delta.pendingNoShow === void 0 ? snap.pendingNoShow : applyStaffArrayDelta(snap.pendingNoShow, delta.pendingNoShow),
	waitingPreview: delta.waitingPreview === void 0 ? snap.waitingPreview : applyStaffArrayDelta(snap.waitingPreview, delta.waitingPreview),
	terminal: delta.terminal === void 0 ? snap.terminal : applyStaffArrayDelta(snap.terminal, delta.terminal)
});
//#endregion
//#region src/lib/baseUrl.ts
/**
* Resolve the queue REST/WebSocket base URL.
*
* Local dev: `vite.config.ts` proxies `/api/*` (REST + WebSocket
* upgrade) onto the wrangler dev worker — same-origin, so the
* `__Host-staff_session` cookie issued by `POST /api/v1/staff/login`
* is preserved across requests and the WS `/queue/feed` upgrade
* tags the socket with the staff capability (ADR-0083 part 2 /
* ADR-0085).
*
* Production: same Cloudflare zone, also same-origin.
*
* The `PUBLIC_API_BASE` escape hatch stays for one-off setups
* that need a non-proxied target.
*/
var apiBaseUrl = () => {
	if (typeof window !== "undefined") {
		const fromEnv = null;
		if (fromEnv !== null && fromEnv.length > 0) return fromEnv.replace(/\/+$/, "");
	}
	return "";
};
//#endregion
//#region src/lib/api.ts
var baseUrl = apiBaseUrl;
var synthError = (kind, status) => ({
	_tag: kind,
	code: `E_${kind === "NetworkError" ? "NET" : "ENVELOPE"}_${String(status)}`
});
var json = async (res) => {
	const traceId = res.headers.get("x-trace-id");
	let body;
	try {
		body = await res.json();
	} catch {
		return {
			ok: false,
			kind: "NetworkError",
			status: res.status,
			error: synthError("NetworkError", res.status),
			traceId
		};
	}
	if (typeof body !== "object" || body === null) return {
		ok: false,
		kind: "InvalidEnvelope",
		status: res.status,
		error: synthError("InvalidEnvelope", res.status),
		traceId
	};
	const b = body;
	if (res.ok && b.ok === true) return {
		ok: true,
		value: body,
		traceId
	};
	if (typeof b.error === "object" && b.error !== null) return {
		ok: false,
		kind: "DomainError",
		status: res.status,
		error: b.error,
		traceId
	};
	return {
		ok: false,
		kind: "InvalidEnvelope",
		status: res.status,
		error: synthError("InvalidEnvelope", res.status),
		traceId
	};
};
var obsPathOf = (input) => {
	try {
		const url = new URL(input, typeof window !== "undefined" ? window.location.origin : "http://obs.local");
		return `${url.pathname}${url.search}`;
	} catch {
		return input;
	}
};
/**
* Default deadline applied to every `fetchJson` call. A hung server
* or a flaky network path used to surface as an indefinite UI hang
* (the previous `fetch(...)` had no `signal`). 30 s is generous
* enough that no legitimate REST round trip on the worker hits it,
* but short enough that the UI surfaces a recoverable error in the
* same minute. Callers that need a longer window (background
* batch, long-poll surrogate) pass their own `signal` in `init`
* and inherit responsibility for the deadline. The combined signal
* via `AbortSignal.any` guarantees the default timeout still
* applies on top of the caller's own abort source.
*/
var FETCH_DEFAULT_TIMEOUT_MS = 3e4;
var fetchJson = async (input, init) => {
	const localTraceId = generateTraceId();
	const method = init?.method ?? "GET";
	const path = obsPathOf(input);
	const startedAt = Date.now();
	const headers = new Headers(init?.headers);
	if (!headers.has("x-trace-id")) headers.set("x-trace-id", localTraceId.toUpperCase());
	obsBus.emit({
		kind: "FetchStart",
		traceId: localTraceId,
		method,
		path,
		at: startedAt
	});
	const timeoutSignal = AbortSignal.timeout(FETCH_DEFAULT_TIMEOUT_MS);
	const signal = init?.signal !== void 0 && init.signal !== null ? AbortSignal.any([init.signal, timeoutSignal]) : timeoutSignal;
	let res;
	try {
		res = await fetch(input, {
			...init,
			headers,
			signal
		});
	} catch (err) {
		if (timeoutSignal.aborted) obsBus.emit({
			kind: "FetchTimeout",
			traceId: localTraceId,
			method,
			path,
			timeoutMs: FETCH_DEFAULT_TIMEOUT_MS,
			at: Date.now()
		});
		else {
			const reason = err instanceof Error ? err.message : String(err);
			obsBus.emit({
				kind: "FetchError",
				traceId: localTraceId,
				method,
				path,
				reason,
				at: Date.now()
			});
		}
		return {
			ok: false,
			kind: "NetworkError",
			status: 0,
			error: synthError("NetworkError", 0),
			traceId: null
		};
	}
	const traceId = res.headers.get("x-trace-id") ?? localTraceId;
	obsBus.emit({
		kind: "FetchEnd",
		traceId,
		method,
		path,
		status: res.status,
		ms: Date.now() - startedAt,
		ok: res.ok,
		at: Date.now()
	});
	return json(res);
};
/**
* Customer-side arrival audit for reservation tickets (ADR-0068).
* Server returns `{ ok: true }` with no `ticket` field; the caller
* triggers a `myTicket` refresh to read the post-check-in state.
*/
var checkIn = async (ticketId) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/check-in`, { method: "POST" });
/**
* Customer-side handle lookup (ADR-0069). The handle is the
* active-set primary key, so this returns the unique active
* ticket if any. 404 → null wrapper would lose the ApiResult
* discrimination; callers inspect `r.ok === false && r.error._tag
* === "TicketNotFound"` to detect the "no active ticket" branch.
* Supersedes the ADR-0064 `myTicket(ticketId, kana, last4)` lookup
* which required the customer to bring the ticketId.
*/
var ticketByHandle = async (input) => {
	const params = new URLSearchParams(input);
	return fetchJson(`${baseUrl()}/api/v1/tickets/by-handle?${params.toString()}`);
};
var cancelTicket = async (ticketId, body) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/cancel`, {
	method: "POST",
	headers: { "content-type": "application/json" },
	body: JSON.stringify(body)
});
var acknowledgeLate = async (ticketId, body) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/late-acknowledge`, {
	method: "POST",
	headers: { "content-type": "application/json" },
	body: JSON.stringify(body)
});
var confirmNoCome = async (ticketId, body) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/no-come-confirm`, {
	method: "POST",
	headers: { "content-type": "application/json" },
	body: JSON.stringify(body)
});
var rescheduleTicket = async (ticketId, body) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/reschedule`, {
	method: "POST",
	headers: { "content-type": "application/json" },
	body: JSON.stringify(body)
});
var shopState = async () => fetchJson(`${baseUrl()}/api/v1/queue`);
/**
* POST /api/v1/staff/login — exchange the deployment secret for a
* JWT (response body) + an HMAC-signed `__Host-staff_session`
* cookie (response Set-Cookie). Same-origin via vite proxy in
* dev + same Cloudflare zone in prod, so the cookie round-trips
* intact and rides the next WebSocket `/queue/feed` upgrade —
* which is how the worker tags the socket `cap:staff` (ADR-0083
* part 2). Without this call no staff cookie exists, the WS
* upgrade falls back to anonymous, and the staff Kanban stays
* at the "読み込み中..." skeleton (ADR-0085).
*/
var staffLogin = async (password) => fetchJson(`${baseUrl()}/api/v1/staff/login`, {
	method: "POST",
	headers: { "content-type": "application/json" },
	body: JSON.stringify({ password })
});
var wsUrl = () => {
	const http = baseUrl();
	return http === "" ? `${typeof window !== "undefined" && window.location.protocol === "https:" ? "wss" : "ws"}://${typeof window !== "undefined" ? window.location.host : ""}` : http.replace(/^http/, "ws");
};
var reconnectDelayMs = (attempt, rng = Math.random) => {
	const base = (() => {
		if (attempt === 0) return 500;
		if (attempt === 1) return 1e3;
		if (attempt === 2) return 2e3;
		if (attempt < 8) return 4e3;
		if (attempt < 16) return 1e4;
		return 3e4;
	})();
	const jitter = (rng() * .4 - .2) * base;
	return Math.max(0, Math.round(base + jitter));
};
/**
* Reconnecting WebSocket projection feed (C12). The handler owns:
*
*   - infinite exponential-backoff reconnect (0.5 / 1 / 2 / 4×5 /
*     10×8 / 30 s) so a transient outage or a DO hibernation cycle
*     never strands an idle tab.
*   - JSON-parse failure isolation: a malformed message surfaces
*     through `onError("ParseError", err)` rather than tripping
*     the message handler's own try/catch silently.
*   - lifecycle visibility: `onState(...)` fires on every state
*     transition so the caller can render a "再接続中..." banner.
*
* Returns a handle with `close()` for the caller's `onDestroy` and
* `state()` for ad-hoc inspection.
*/
/**
* D2/ADR-0100 — dependent-state contract for the WS connection,
* named here as a comment-only spec (knip / biome flag an
* unexported / unused type alias, and an exported alias without
* a consumer is the same — the future refactor that lifts the
* closure body into this shape lands the actual type alongside
* its consumer).
*
* Invariant: "open ⇒ at least one capability's local snapshot is
* non-null". The runtime closure currently scatters this across
* `currentState`, `localShopState`, and `localStaffShopState`;
* the future refactor collapses them into a single tagged-union:
*
*   type FeedConnection =
*     | { state: "connecting"; shop: null }
*     | { state: "open"; shop: ShopState | StaffShopState }
*     | { state: "reconnecting"; shop: ShopState | StaffShopState | null }
*     | { state: "closed"; shop: null }
*
* The delta-before-snapshot defense (close 1011 + reconnect,
* ADR-0075) re-enters `"connecting"` and the slot resets to null.
* The server-side `pendingConnects` (C1) is the mirror invariant
* on the producer side.
*/
var connectQueueFeed = (callbacks) => {
	let attempt = 0;
	let manualClose = false;
	let socket = null;
	let currentState = "connecting";
	let reconnectTimer;
	let localShopState = null;
	let localStaffShopState = null;
	const setState = (next) => {
		currentState = next;
		callbacks.onState?.(next);
	};
	let keepaliveTimer;
	const KEEPALIVE_INTERVAL_MS = 3e4;
	const stopKeepalive = () => {
		if (keepaliveTimer !== void 0) {
			clearInterval(keepaliveTimer);
			keepaliveTimer = void 0;
		}
	};
	const connect = () => {
		socket = new WebSocket(`${wsUrl()}/api/v1/queue/feed`);
		socket.onopen = () => {
			attempt = 0;
			setState("open");
			obsBus.emit({
				kind: "WsOpen",
				at: Date.now()
			});
			stopKeepalive();
			keepaliveTimer = setInterval(() => {
				if (socket?.readyState === WebSocket.OPEN) socket.send("ping");
			}, KEEPALIVE_INTERVAL_MS);
		};
		socket.onmessage = (event) => {
			if (event.data === "pong") return;
			try {
				const parsed = JSON.parse(event.data);
				if (typeof parsed === "object" && parsed !== null && parsed.v === 6) {
					const env = parsed;
					obsBus.emit({
						kind: "WsFrameIn",
						capability: env.capability,
						frameKind: env.kind,
						bytes: event.data.length,
						triggerTraceId: env.triggerTraceId ?? null,
						at: Date.now()
					});
					if (env.kind === "snapshot") if (env.capability === "staff") {
						localStaffShopState = env.snapshot;
						localShopState = null;
						setShopState(env.snapshot);
						callbacks.onProjection(env.snapshot);
					} else {
						localShopState = env.snapshot;
						localStaffShopState = null;
						setShopState(env.snapshot);
						callbacks.onProjection(env.snapshot);
					}
					else if (env.capability === "staff" && localStaffShopState !== null) {
						const merged = applyStaffShopStateDelta(localStaffShopState, env.delta);
						localStaffShopState = merged;
						setShopState(merged);
						callbacks.onProjection(merged);
					} else if (env.capability === "anonymous" && localShopState !== null) {
						const merged = applyShopStateDelta(localShopState, env.delta);
						localShopState = merged;
						setShopState(merged);
						callbacks.onProjection(merged);
					} else socket?.close(1011, "delta-before-snapshot");
					return;
				}
				callbacks.onProjection(parsed);
			} catch (err) {
				callbacks.onError?.("ParseError", err);
			}
		};
		socket.onerror = (err) => {
			obsBus.emit({
				kind: "WsError",
				reason: err.type,
				at: Date.now()
			});
			callbacks.onError?.("NetworkError", err);
		};
		socket.onclose = (event) => {
			stopKeepalive();
			obsBus.emit({
				kind: "WsClose",
				code: event.code,
				reason: event.reason,
				wasClean: event.wasClean,
				at: Date.now()
			});
			if (manualClose) return;
			const delay = reconnectDelayMs(attempt);
			attempt += 1;
			setState("reconnecting");
			reconnectTimer = setTimeout(connect, delay);
		};
	};
	connect();
	return {
		close: () => {
			manualClose = true;
			if (reconnectTimer !== void 0) clearTimeout(reconnectTimer);
			stopKeepalive();
			socket?.close(1e3, "client-done");
		},
		state: () => currentState
	};
};
var staffHeaders = (token) => ({
	"content-type": "application/json",
	"x-staff-token": token
});
var callSpecific = async (token, ticketId) => fetchJson(`${baseUrl()}/api/v1/queue/call-specific`, {
	method: "POST",
	headers: staffHeaders(token),
	body: JSON.stringify({ ticketId })
});
var markServed = async (token, ticketId) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/served`, {
	method: "POST",
	headers: staffHeaders(token)
});
var markNoShow = async (token, ticketId) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/no-show`, {
	method: "POST",
	headers: staffHeaders(token)
});
/**
* Recall a mistakenly-called ticket: Called → Waiting. The ticket
* keeps its original `seq` so it returns to the head of the queue;
* the worker emits a `Recalled` event alongside the original `Called`
* for audit. Surfaces the same `InvalidStateTransition` (409) the
* other staff actions do when racing with a colleague.
*/
var recall = async (token, ticketId) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/recall`, {
	method: "POST",
	headers: staffHeaders(token)
});
var staffCancel = async (token, ticketId, reason) => fetchJson(`${baseUrl()}/api/v1/tickets/${ticketId}/cancel`, {
	method: "POST",
	headers: staffHeaders(token),
	body: JSON.stringify({ reason })
});
//#endregion
export { confirmNoCome as a, markServed as c, shopState as d, staffCancel as f, checkIn as i, recall as l, ticketByHandle as m, callSpecific as n, connectQueueFeed as o, staffLogin as p, cancelTicket as r, markNoShow as s, acknowledgeLate as t, rescheduleTicket as u };
