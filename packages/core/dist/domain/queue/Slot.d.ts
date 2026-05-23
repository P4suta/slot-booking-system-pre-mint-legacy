import type { Temporal } from "@js-temporal/polyfill";
import { Schema } from "effect";
import type { BusinessTimeZone } from "../value-objects/BusinessTimeZone.js";
/**
 * Slot value object — ADR-0066.
 *
 * A reservation lives in one (date, bucketId) pair on a fixed
 * granularity grid. Granularity is minutes-per-bucket, so a
 * 30-minute granularity gives 48 buckets per day numbered 0..47.
 *
 * The Schema:
 *
 *   Slot       = (date, bucketId, granularity, capacity)
 *   BucketId   = ℤ / (MINUTES_PER_DAY / granularity)
 *
 * Allen interval algebra reduces here to {equals, before, after}
 * on the bucketId equivalence class — `overlaps` is bucket-id
 * equality at fixed `(date, granularity)`.
 *
 * The morphism `bucketOf : Interval → BucketId` is exposed for
 * a future continuous-slot extension that adopts the same
 * Schema; `intervalOf` is its right-inverse on the half-open
 * `[startAt, endAt)` instant interval.
 */
export declare const SlotGranularitySchema: Schema.Literals<readonly [15, 30, 60]>;
export type SlotGranularity = Schema.Schema.Type<typeof SlotGranularitySchema>;
export declare const ALL_SLOT_GRANULARITIES: readonly SlotGranularity[];
/** Number of distinct bucket ids per day for a given granularity. */
export declare const bucketsPerDay: (g: SlotGranularity) => number;
/**
 * A bucket id is a non-negative integer; the upper bound is
 * `bucketsPerDay(granularity) - 1`. The Schema brands the type
 * but does not encode the granularity-dependent upper bound
 * (Schema.Number cannot statically depend on a sibling field);
 * `bucketOf` produces only valid values, and `bucketsPerDay`
 * pins the bound for runtime checks elsewhere.
 */
export declare const BucketIdSchema: Schema.brand<Schema.Number, "BucketId">;
export type BucketId = Schema.Schema.Type<typeof BucketIdSchema>;
/**
 * Slot capacity. Bounded to positive integers ≤ 999 so the
 * domain invariant "a slot holds a meaningful, finite number of
 * reservations" is encoded at the schema layer (A3 / ADR-0100).
 *
 * Without the bound, `capacity: Schema.Number` admitted negative
 * numbers / NaN / Infinity, which `slotOccupancy` would fold into
 * meaningless availability arithmetic (taken > capacity, taken ===
 * Infinity, etc.). 999 is several orders of magnitude above any
 * plausible bucket capacity for queue-style booking — a deploy that
 * needs more is structurally a different domain.
 */
export declare const SlotCapacitySchema: Schema.Number;
export declare const SlotSchema: Schema.Struct<{
    readonly date: Schema.decodeTo<Schema.declare<Temporal.PlainDate, Temporal.PlainDate>, Schema.String, never, never>;
    readonly bucketId: Schema.brand<Schema.Number, "BucketId">;
    readonly granularity: Schema.Literals<readonly [15, 30, 60]>;
    readonly capacity: Schema.Number;
}>;
export type Slot = Schema.Schema.Type<typeof SlotSchema>;
/**
 * Project an Instant onto a BucketId at fixed granularity in the
 * business time zone. The instant's local time-of-day, expressed
 * in minutes from midnight, is integer-divided by granularity.
 *
 * Total: every Instant maps to exactly one bucket. Saturating
 * 23:59 → bucket `bucketsPerDay - 1` falls out of the floor.
 */
export declare const bucketOf: (at: Temporal.Instant, tz: BusinessTimeZone, granularity: SlotGranularity) => BucketId;
/**
 * Inverse of `bucketOf` lifted to slots: the half-open
 * `[startAt, endAt)` instant interval the slot covers in the
 * business time zone. `endAt - startAt === granularity` minutes
 * by construction.
 */
export declare const intervalOf: (slot: Slot, tz: BusinessTimeZone) => {
    readonly startAt: Temporal.Instant;
    readonly endAt: Temporal.Instant;
};
/**
 * Allen interval algebra restricted to the fixed bucket grid:
 * two slots overlap iff they share the same `(date, bucketId,
 * granularity)` triple — equivalence-class equality.
 *
 * Reflexive (`overlaps(a, a) === true`), symmetric, and
 * transitive (it is the equivalence relation). Slots with
 * different granularities never overlap by this predicate;
 * mixing granularities at runtime is a configuration error, not
 * an overlap event.
 */
export declare const overlaps: (a: Slot, b: Slot) => boolean;
/**
 * Commutative monoid on slot occupancy counts: `(ℕ, +, 0)`. Used
 * by `slotOccupancy` (ADR-0066, ADR-0067) to fold per-ticket
 * contributions into one bucket count.
 */
export declare const mergeOccupancy: (a: number, b: number) => number;
export declare const ZERO_OCCUPANCY = 0;
//# sourceMappingURL=Slot.d.ts.map