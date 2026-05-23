/**
 * Vector clock — Lamport (1978) / Fidge & Mattern (1988) (ADR-0081
 * part 1). Each replica owns one slot in a `(siteId → counter)`
 * map; advancing time increments the owner's counter; merging two
 * clocks takes the elementwise maximum.
 *
 * `VectorClock` carries the happens-before partial order:
 *
 *   `a ≤ b`  iff  ∀ s. a[s] ≤ b[s]
 *   `a < b`  iff  a ≤ b ∧ a ≠ b
 *   `a ∥ b` (concurrent) iff  ¬(a ≤ b) ∧ ¬(b ≤ a)
 *
 * The slot-booking wire envelope (v6, ADR-0081 part 2) uses the
 * clock to detect snapshot/delta gaps: a client whose `since`
 * vector is incomparable with the server's must resync.
 *
 * Implementation is structural (readonly record with a deep-clone
 * `tick` / `merge` discipline) so values are safely shared across
 * delta envelopes without aliasing.
 */
import type { SiteId } from "./GCounter.js";
export type VectorClock = {
    readonly counters: ReadonlyMap<SiteId, number>;
};
export declare const VectorClock: {
    readonly empty: () => VectorClock;
    readonly of: (counters: Readonly<Record<SiteId, number>>) => VectorClock;
    readonly get: (clock: VectorClock, site: SiteId) => number;
    /** Advance `site`'s counter by 1. Pure — returns a new clock. */
    readonly tick: (clock: VectorClock, site: SiteId) => VectorClock;
    /**
     * Elementwise max. Idempotent, commutative, associative — the
     * three CRDT lattice laws (pinned by property test).
     */
    readonly merge: (a: VectorClock, b: VectorClock) => VectorClock;
    /** `a ≤ b`: every site's a-counter is ≤ b-counter. */
    readonly leq: (a: VectorClock, b: VectorClock) => boolean;
    /** Strict happens-before: `a ≤ b ∧ a ≠ b`. */
    readonly happensBefore: (a: VectorClock, b: VectorClock) => boolean;
    /** Concurrent — incomparable under the happens-before partial order. */
    readonly concurrent: (a: VectorClock, b: VectorClock) => boolean;
    readonly equals: (a: VectorClock, b: VectorClock) => boolean;
};
//# sourceMappingURL=VectorClock.d.ts.map