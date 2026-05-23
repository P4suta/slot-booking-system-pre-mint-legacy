import { Temporal } from "@js-temporal/polyfill";
const make = (kind, ms) => {
    if (!Number.isInteger(ms) || ms < 0 || !Number.isFinite(ms)) {
        throw new RangeError(`Duration<${kind}> must be a non-negative integer of ms, got ${String(ms)}`);
    }
    return { ms, kind };
};
/**
 * Constructors and algebraic operations over `Duration<K>`.
 *
 * The shape matches a commutative monoid `(Duration<K>, add, zero)` —
 * laws checked in `test/value-objects/Duration.test.ts`. `compare`
 * defines a total order; together they give an ordered abelian monoid
 * sufficient for heap keys / coalesce windows / EDF lateness.
 */
export const Duration = {
    ms: (kind, ms) => make(kind, ms),
    seconds: (kind, s) => make(kind, Math.round(s * 1000)),
    minutes: (kind, m) => make(kind, Math.round(m * 60_000)),
    zero: (kind) => make(kind, 0),
    fromTemporal: (kind, d) => make(kind, Math.round(d.total({ unit: "milliseconds" }))),
    toMillis: (d) => d.ms,
    toTemporal: (d) => Temporal.Duration.from({ milliseconds: d.ms }),
    add: (a, b) => ({
        ms: a.ms + b.ms,
        kind: a.kind,
    }),
    compare: (a, b) => a.ms < b.ms ? -1 : a.ms > b.ms ? 1 : 0,
    equals: (a, b) => a.ms === b.ms,
    /**
     * Add `d` to an epoch-millisecond instant. Convenience to avoid the
     * `now + Duration.toMillis(d)` idiom proliferating at every alarm /
     * grace deadline call site.
     */
    addToEpoch: (epochMs, d) => epochMs + d.ms,
};
//# sourceMappingURL=Duration.js.map