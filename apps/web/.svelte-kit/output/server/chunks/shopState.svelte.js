import "./index-server.js";
import { t as generateTraceId } from "./traceId.js";
//#region src/lib/obs/reporter.ts
var ENDPOINT = "/api/v1/__/client-error";
var COALESCE_MS = 1e3;
var SESSION_ID_KEY = "obs.sessionId.v1";
var isReportable = (severity) => severity === "warning" || severity === "error";
var hasWindow = () => typeof window !== "undefined";
var readSessionId = () => {
	if (!hasWindow()) return generateTraceId();
	try {
		const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
		if (existing !== null && existing.length > 0) return existing;
	} catch {
		return generateTraceId();
	}
	const fresh = generateTraceId();
	try {
		window.sessionStorage.setItem(SESSION_ID_KEY, fresh);
	} catch {}
	return fresh;
};
var memo = { sessionId: null };
var sessionId = () => {
	memo.sessionId ??= readSessionId();
	return memo.sessionId;
};
var userAgent = () => {
	if (!hasWindow()) return "ssr";
	try {
		return typeof navigator !== "undefined" && typeof navigator.userAgent === "string" ? navigator.userAgent : "unknown";
	} catch {
		return "unknown";
	}
};
/**
* Strip free-text customer-handle fields so the prod reporter never
* relays `nameKana` / `phoneLast4` / `freeText` (ADR-0064 PII set)
* even if a future event variant accidentally carries one.
* Operates on `unknown` defensively because severity-overridden
* events may have been hand-built with extra fields.
*/
var PII_FIELDS = new Set([
	"nameKana",
	"phoneLast4",
	"freeText"
]);
var sanitiseValue = (value) => {
	if (value === null) return value;
	if (Array.isArray(value)) return value.map(sanitiseValue);
	if (typeof value === "object") {
		const out = {};
		for (const [k, v] of Object.entries(value)) out[k] = PII_FIELDS.has(k) ? "<redacted>" : sanitiseValue(v);
		return out;
	}
	return value;
};
var sanitise = (event) => sanitiseValue(event);
var state = {
	pending: [],
	timer: null
};
var flush = () => {
	state.timer = null;
	if (state.pending.length === 0) return;
	if (!hasWindow() || typeof fetch === "undefined") {
		state.pending = [];
		return;
	}
	const payload = {
		events: state.pending.map(sanitise),
		sessionId: sessionId(),
		ua: userAgent()
	};
	state.pending = [];
	fetch(ENDPOINT, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(payload),
		keepalive: true
	}).catch((err) => {
		console.error("[obs.reporter] failed to POST batch", err);
	});
};
var reportEvent = (event) => {
	if (!isReportable(event.severity)) return;
	state.pending.push(event);
	state.timer ??= setTimeout(flush, COALESCE_MS);
};
var SESSION_KEY = "obs.ring.v1";
var hasSessionStorage = () => {
	if (typeof window === "undefined") return false;
	try {
		return typeof window.sessionStorage !== "undefined";
	} catch {
		return false;
	}
};
var restoreFromSession = () => {
	if (!hasSessionStorage()) return [];
	try {
		const raw = window.sessionStorage.getItem(SESSION_KEY);
		if (raw === null) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed;
	} catch {
		return [];
	}
};
var persist = (entries) => {
	if (!hasSessionStorage()) return;
	try {
		window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(entries));
	} catch {}
};
var createRing = () => {
	const buffer = new Array(256);
	let head = 0;
	let count = 0;
	const restored = restoreFromSession();
	const restoredStart = Math.max(0, restored.length - 256);
	for (let i = restoredStart; i < restored.length; i += 1) {
		buffer[head] = restored[i];
		head = (head + 1) % 256;
		if (count < 256) count += 1;
	}
	const collectSnapshot = () => {
		const out = [];
		const start = (head - count + 256) % 256;
		for (let i = 0; i < count; i += 1) {
			const slot = buffer[(start + i) % 256];
			if (slot !== void 0) out.push(slot);
		}
		return out;
	};
	return {
		push: (entry) => {
			buffer[head] = entry;
			head = (head + 1) % 256;
			if (count < 256) count += 1;
			persist(collectSnapshot());
		},
		snapshot: collectSnapshot,
		clear: () => {
			head = 0;
			count = 0;
			for (let i = 0; i < 256; i += 1) buffer[i] = void 0;
			if (hasSessionStorage()) try {
				window.sessionStorage.removeItem(SESSION_KEY);
			} catch {}
		}
	};
};
//#endregion
//#region src/lib/obs/bus.ts
/**
* Default severity per event `kind`. Kept as a table rather than a
* series of `if` branches so the policy is auditable at a glance.
* Per-emit overrides at the call site take precedence — callers
* with extra context (e.g. `WsClose` with `code = 4429`) should
* pass an explicit severity argument.
*/
var DEFAULT_BY_KIND = {
	FetchStart: "debug",
	FetchEnd: "debug",
	FetchError: "error",
	FetchTimeout: "warning",
	WsOpen: "info",
	WsFrameIn: "debug",
	WsClose: "info",
	WsError: "error",
	StoreMutation: "debug",
	UncaughtError: "error",
	Lifecycle: "info"
};
/**
* Context-aware severity adjustment. Applies *after* the default
* lookup, *before* a caller-specified override. Encodes the
* heuristics that depend on event fields rather than kind alone.
*/
var adjustForContext = (event, base) => {
	if (event.kind === "FetchEnd" && !event.ok) return "warning";
	if (event.kind === "WsClose" && event.code >= 4e3) return "warning";
	return base;
};
var defaultSeverityFor = (event) => adjustForContext(event, DEFAULT_BY_KIND[event.kind]);
var subscribers = /* @__PURE__ */ new Set();
var ring = createRing();
var broadcast = (event) => {
	for (const fn of subscribers) try {
		fn(event);
	} catch (err) {
		console.error("[obs.bus] subscriber threw", err);
	}
};
var obsBus = {
	emit: (event, severity) => {
		const finalSeverity = severity ?? defaultSeverityFor(event);
		const enriched = {
			...event,
			severity: finalSeverity
		};
		ring.push(enriched);
		reportEvent(enriched);
		broadcast(enriched);
	},
	subscribe: (fn) => {
		subscribers.add(fn);
		return () => {
			subscribers.delete(fn);
		};
	},
	snapshot: () => ring.snapshot(),
	clear: () => {
		ring.clear();
	}
};
var installGlobal = () => {
	if (typeof window === "undefined") return;
	const target = window;
	target.__obs = {
		snapshot: () => obsBus.snapshot(),
		clear: () => {
			obsBus.clear();
		}
	};
};
installGlobal();
var wireGlobalHandlers = () => {
	if (typeof window === "undefined") return;
	const target = window;
	if (target.__obsHandlersInstalled === true) return;
	target.__obsHandlersInstalled = true;
	window.addEventListener("error", (ev) => {
		obsBus.emit({
			kind: "UncaughtError",
			message: typeof ev.message === "string" ? ev.message : "unknown",
			stack: ev.error instanceof Error ? ev.error.stack ?? null : null,
			at: Date.now()
		});
	});
	window.addEventListener("unhandledrejection", (ev) => {
		const reason = ev.reason;
		const message = reason instanceof Error ? reason.message : typeof reason === "string" ? reason : "unhandled rejection";
		const stack = reason instanceof Error ? reason.stack ?? null : null;
		obsBus.emit({
			kind: "UncaughtError",
			message,
			stack,
			at: Date.now()
		});
	});
};
wireGlobalHandlers();
//#endregion
//#region src/lib/stores/shopState.svelte.ts
var isStaffShopState = (v) => "terminal" in v;
var shopStateStore = { value: null };
var summariseShopState = (next) => {
	const capability = isStaffShopState(next) ? "staff" : "anonymous";
	const terminalSuffix = isStaffShopState(next) ? ` terminal=${String(next.terminal.length)}` : "";
	return `${capability} waitingCount=${String(next.waitingCount)}${terminalSuffix}`;
};
var setShopState = (next) => {
	shopStateStore.value = next;
	obsBus.emit({
		kind: "StoreMutation",
		store: "shopState",
		summary: summariseShopState(next),
		at: Date.now()
	});
};
//#endregion
export { obsBus as i, setShopState as n, shopStateStore as r, isStaffShopState as t };
