import { Result, Schema } from "effect";
/**
 * Request-scoped correlation identifier surfaced in logs, error
 * payloads, HTTP response headers, and event records. ULID-shaped
 * for time-ordering and high entropy. Must never be derived from
 * customer PII.
 */
export declare const TraceIdSchema: Schema.brand<Schema.String, "TraceId">;
export type TraceId = Schema.Schema.Type<typeof TraceIdSchema>;
export declare const isTraceId: (s: string) => s is TraceId;
export declare const parseTraceId: (s: string) => Result.Result<TraceId, {
    readonly _tag: "InvalidTraceId";
    readonly value: string;
}>;
/**
 * Re-encode a 128-bit OTel hex traceId (32 chars) as a Crockford
 * base32 ULID (26 chars). Both encodings carry the same 128 bits;
 * the runbook (ADR-0038) documents this cross-link so an operator
 * can pivot between OTel-native trace search and audit-log queries.
 *
 * Returns undefined for a no-op span's all-zero traceId, since that
 * is OTel's sentinel for "no recording" — log/audit sinks should
 * omit `traceId` entirely rather than persist a sentinel value.
 */
export declare const traceIdFromHex: (hex: string) => TraceId | undefined;
//# sourceMappingURL=TraceId.d.ts.map