export const GCounter = {
    empty: () => ({ slots: new Map() }),
    /** Total observed count across every slot. */
    value: (counter) => {
        let sum = 0;
        for (const v of counter.slots.values())
            sum += v;
        return sum;
    },
    /** Increment `site`'s slot by `n` (default 1). `n` must be non-negative. */
    increment: (counter, site, n = 1) => {
        if (n < 0 || !Number.isInteger(n)) {
            throw new RangeError(`GCounter increment must be a non-negative integer, got ${String(n)}`);
        }
        const next = new Map(counter.slots);
        next.set(site, (next.get(site) ?? 0) + n);
        return { slots: next };
    },
    /** Elementwise maximum — the CRDT join. */
    merge: (a, b) => {
        const next = new Map(a.slots);
        for (const [site, count] of b.slots) {
            const prev = next.get(site) ?? 0;
            next.set(site, Math.max(prev, count));
        }
        return { slots: next };
    },
    equals: (a, b) => {
        if (a.slots.size !== b.slots.size)
            return false;
        for (const [site, count] of a.slots) {
            if (b.slots.get(site) !== count)
                return false;
        }
        return true;
    },
};
//# sourceMappingURL=GCounter.js.map