import { Temporal } from "@js-temporal/polyfill";
import { Schema } from "effect";
/**
 * Effect Schema declarations for the Temporal types we care about. Each
 * Schema is the canonical encoded form (ISO-8601 string) ↔ in-memory
 * Temporal object pair, derived through `Schema.decodeTo` overlays
 * with fallible getters. The decode side surfaces `Temporal.X.from`
 * failures as `SchemaIssue.InvalidValue` so `summarizeParse`
 * (`domain/errors/fromParseError.ts`) can render them uniformly.
 *
 * Production sinks (D1 columns, JSON HTTP bodies) speak the ISO-8601
 * string; the domain model stays in `Temporal` to keep arithmetic
 * total.
 *
 * Each declaration also carries a `toArbitrary` annotation so
 * `Schema.toArbitrary(schema)` (and our `schemaToArbitrary` helper)
 * synthesises a fast-check generator without any per-call site
 * shimming. Generators bound the search space to plausible business
 * values: PlainTime second precision (no nanos), PlainDate inside
 * 2000-2099 (epoch-day arithmetic stays in 32-bit range), Instant
 * within ±100 years of epoch.
 */
/**
 * One day expressed as minutes — the shared invariant behind both the
 * 1440-bit per-day slot bitmap (ADR-0012) and the `Minutes` value
 * object's upper cap. Anywhere this constant is recomputed as
 * `24 * 60` is a missed dependency on the same fact.
 */
export declare const MINUTES_PER_DAY = 1440;
export declare const InstantSelf: Schema.declare<Temporal.Instant, Temporal.Instant>;
export declare const PlainDateSelf: Schema.declare<Temporal.PlainDate, Temporal.PlainDate>;
export declare const PlainTimeSelf: Schema.declare<Temporal.PlainTime, Temporal.PlainTime>;
export declare const InstantSchema: Schema.decodeTo<Schema.declare<Temporal.Instant, Temporal.Instant>, Schema.String, never, never>;
export declare const PlainDateSchema: Schema.decodeTo<Schema.declare<Temporal.PlainDate, Temporal.PlainDate>, Schema.String, never, never>;
export declare const PlainTimeSchema: Schema.decodeTo<Schema.declare<Temporal.PlainTime, Temporal.PlainTime>, Schema.String, never, never>;
//# sourceMappingURL=Temporal.d.ts.map