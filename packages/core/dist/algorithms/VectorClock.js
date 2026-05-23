export const VectorClock = {
    empty: () => ({ counters: new Map() }),
    of: (counters) => ({
        counters: new Map(Object.entries(counters)),
    }),
    get: (clock, site) => clock.counters.get(site) ?? 0,
    /** Advance `site`'s counter by 1. Pure — returns a new clock. */
    tick: (clock, site) => {
        const next = new Map(clock.counters);
        next.set(site, (next.get(site) ?? 0) + 1);
        return { counters: next };
    },
    /**
     * Elementwise max. Idempotent, commutative, associative — the
     * three CRDT lattice laws (pinned by property test).
     */
    merge: (a, b) => {
        const next = new Map(a.counters);
        for (const [site, count] of b.counters) {
            const prev = next.get(site) ?? 0;
            next.set(site, Math.max(prev, count));
        }
        return { counters: next };
    },
    /** `a ≤ b`: every site's a-counter is ≤ b-counter. */
    leq: (a, b) => {
        for (const [site, count] of a.counters) {
            if ((b.counters.get(site) ?? 0) < count)
                return false;
        }
        return true;
    },
    /** Strict happens-before: `a ≤ b ∧ a ≠ b`. */
    happensBefore: (a, b) => VectorClock.leq(a, b) && !VectorClock.equals(a, b),
    /** Concurrent — incomparable under the happens-before partial order. */
    concurrent: (a, b) => !VectorClock.leq(a, b) && !VectorClock.leq(b, a),
    equals: (a, b) => {
        if (a.counters.size !== b.counters.size)
            return false;
        for (const [site, count] of a.counters) {
            if (b.counters.get(site) !== count)
                return false;
        }
        return true;
    },
};
//# sourceMappingURL=VectorClock.js.map