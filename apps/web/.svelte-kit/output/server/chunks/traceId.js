//#region src/lib/obs/traceId.ts
/**
* Client-side ULID generator (Stage 20 / ADR-0088).
*
* Produces a 26-character Crockford base32 string that is structurally
* identical to the server's {@link TraceId} (packages/core/src/domain/
* errors/TraceId.ts) — 48 bits of unix-millis timestamp followed by 80
* bits of `crypto.getRandomValues` entropy. We emit lowercase because
* the customer-facing `X-Trace-Id` echo flows through Cloudflare which
* is case-insensitive for headers; the server's TraceIdSchema accepts
* the canonical uppercase form, so callers MUST uppercase before
* round-tripping to a server endpoint. The downstream `api.ts`
* instrumentation does this at the fetch-header boundary.
*
* Why a ULID rather than a UUIDv4: the same correlation id is now
* used as the audit-log row primary key (ADR-0038), where the
* time-ordered prefix gives an index-friendly insertion pattern and
* lets ad-hoc operator queries `WHERE traceId > <minute>` work as a
* coarse time filter without an explicit `at` column.
*
* Crockford alphabet excludes I/L/O/U to dodge OCR / handwriting
* confusion with 1/0/V — the audit reporter sometimes prints these
* onto a paper receipt, so the cost-free decision is to keep the
* encoding identical end-to-end.
*/
var CROCKFORD_LOWER = "0123456789abcdefghjkmnpqrstvwxyz";
var TS_LEN = 10;
var RAND_LEN = 16;
var TOTAL_LEN = TS_LEN + RAND_LEN;
/**
* Encode a non-negative integer into `len` base-32 chars (right-
* aligned, zero-padded). The input is bounded to 48 bits so the
* multiplication-free divmod loop using JS Number is safe — at
* 2^48 the IEEE-754 representation is still exact.
*/
var encodeNumber = (value, len) => {
	let n = value;
	let out = "";
	for (let i = 0; i < len; i += 1) {
		const idx = n & 31;
		out = `${CROCKFORD_LOWER.charAt(idx)}${out}`;
		n = Math.floor(n / 32);
	}
	return out;
};
/**
* Encode a `Uint8Array` of bytes (80 bits → 10 bytes) into Crockford
* base-32. Standard MSB-first packing: walk the bytes accumulating a
* bit-buffer, emit a char each time we have >= 5 bits.
*/
var encodeBytes = (bytes, len) => {
	let acc = 0;
	let accBits = 0;
	let out = "";
	for (let i = 0; i < bytes.length && out.length < len; i += 1) {
		acc = acc << 8 | (bytes[i] ?? 0);
		accBits += 8;
		while (accBits >= 5 && out.length < len) {
			const shift = accBits - 5;
			const idx = acc >> shift & 31;
			out += CROCKFORD_LOWER.charAt(idx);
			accBits -= 5;
			acc &= (1 << accBits) - 1;
		}
	}
	while (out.length < len) out += "0";
	return out;
};
var getRandomBytes = (n) => {
	const bytes = new Uint8Array(n);
	if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") {
		globalThis.crypto.getRandomValues(bytes);
		return bytes;
	}
	throw new Error("crypto.getRandomValues unavailable; cannot generate traceId");
};
var generateTraceId = () => {
	const id = `${encodeNumber(Date.now(), TS_LEN)}${encodeBytes(getRandomBytes(10), RAND_LEN)}`;
	if (id.length !== TOTAL_LEN) throw new Error(`traceId length invariant broken: ${String(id.length)}`);
	return id;
};
//#endregion
export { generateTraceId as t };
