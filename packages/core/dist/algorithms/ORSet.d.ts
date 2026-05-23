/**
 * Observed-Remove Set (OR-Set) — Shapiro et al. (2011) state-based
 * CRDT (ADR-0081). Add wins over concurrent remove via per-add
 * unique tags: each `add(x)` mints a fresh tag and records `(x,
 * tag)`; `remove(x)` collects the currently-observed tags into a
 * tombstone set; an element is present iff its tag set has an
 * untombstoned member.
 *
 * The v6 `ShopState.callableNow` is an OR-Set of `TicketId`. A
 * concurrent "add EDF entry on DO replica A" + "remove on replica
 * B because the customer cancelled" converge to **add** wins —
 * matching the staff Kanban's UX expectation that a fresh callable
 * doesn't get clobbered by a stale cancel.
 *
 * Laws (pinned by property test):
 *   - associativity / commutativity / idempotency of merge
 *   - convergence: replicas applying the same set of operations
 *     in arbitrary order observe the same membership.
 */
import type { Tag } from "./ORMap.js";
export type ORSet<T> = {
    readonly elements: ReadonlyMap<T, ReadonlySet<Tag>>;
    readonly tombstones: ReadonlySet<Tag>;
};
export declare const ORSet: {
    readonly empty: <T>() => ORSet<T>;
    /** Membership: a single non-tombstoned tag witnesses presence. */
    readonly has: <T>(set: ORSet<T>, value: T) => boolean;
    /** Materialised value set, with tombstones honoured. */
    readonly values: <T>(set: ORSet<T>) => readonly T[];
    /** Add `value` with a freshly minted tag. */
    readonly add: <T>(set: ORSet<T>, value: T, tag: Tag) => ORSet<T>;
    /**
     * Remove every currently-observed tag for `value`. Concurrent
     * adds with *fresh* tags survive — that's the OR-Set's
     * "add wins" semantics.
     */
    readonly remove: <T>(set: ORSet<T>, value: T) => ORSet<T>;
    /** Set-theoretic join: tag-set union per element + tombstone union. */
    readonly merge: <T>(a: ORSet<T>, b: ORSet<T>) => ORSet<T>;
    readonly equals: <T>(a: ORSet<T>, b: ORSet<T>) => boolean;
};
//# sourceMappingURL=ORSet.d.ts.map