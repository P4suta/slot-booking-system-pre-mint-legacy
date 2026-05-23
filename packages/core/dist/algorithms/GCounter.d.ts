/**
 * Grow-only counter (G-Counter) — Shapiro et al. (2011) state-based
 * CRDT (ADR-0081). Each replica owns one slot in a `(siteId →
 * count)` map; the observed value is the sum across slots. Local
 * increments touch only the owner's slot; merging is the elementwise
 * maximum. Total count is monotonic by construction (no
 * decrements).
 *
 * Powers the v6 `ShopState.laneCounts`: walk-in / priority /
 * reservation cardinality is a sum of per-replica observations,
 * accumulating across DO migrations / replays.
 *
 * Laws (pinned by property test):
 *   - associativity: merge(merge(a, b), c) = merge(a, merge(b, c))
 *   - commutativity: merge(a, b) = merge(b, a)
 *   - idempotency:   merge(a, a) = a
 *   - monotonicity:  value(merge(a, b)) ≥ max(value(a), value(b))
 */
export type SiteId = string;
export type GCounter = {
    readonly slots: ReadonlyMap<SiteId, number>;
};
export declare const GCounter: {
    readonly empty: () => GCounter;
    /** Total observed count across every slot. */
    readonly value: (counter: GCounter) => number;
    /** Increment `site`'s slot by `n` (default 1). `n` must be non-negative. */
    readonly increment: (counter: GCounter, site: SiteId, n?: number) => GCounter;
    /** Elementwise maximum — the CRDT join. */
    readonly merge: (a: GCounter, b: GCounter) => GCounter;
    readonly equals: (a: GCounter, b: GCounter) => boolean;
};
//# sourceMappingURL=GCounter.d.ts.map