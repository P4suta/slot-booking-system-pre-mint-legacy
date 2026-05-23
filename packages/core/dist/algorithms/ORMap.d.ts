/**
 * Observed-Remove Map (OR-Map) — key/value CRDT with last-writer-
 * wins semantics on the value side and OR-Set semantics on the key
 * side (ADR-0081). Each insert mints a unique tag; deletes collect
 * currently-observed tags into a tombstone set; concurrent
 * insert+delete on the same key resolves to insert (the fresh tag
 * survives the tombstone).
 *
 * The value carried per tag is the full payload at insert time, so
 * a concurrent "update Ticket on replica A" + "update on replica B"
 * keeps both tags; the materialised view picks the one with the
 * highest `version` (caller-supplied per-value monotone clock).
 *
 * Powers the v6 `ShopState.tickets`: a TicketId → ProjectionEntry
 * map that converges across DO replicas without flapping.
 *
 * Laws (pinned by property test):
 *   - associativity / commutativity / idempotency of merge
 *   - convergence under arbitrary operation interleaving.
 */
export type Tag = string;
export type ORMapEntry<V> = {
    readonly tag: Tag;
    readonly value: V;
};
export type ORMap<K, V> = {
    readonly entries: ReadonlyMap<K, readonly ORMapEntry<V>[]>;
    readonly tombstones: ReadonlySet<Tag>;
};
/**
 * Resolver picks one of the surviving entries for a key. Default
 * resolver uses tag's natural string order — callers can pass a
 * value-aware resolver (e.g. monotone `version` field) for LWW
 * semantics tailored to the payload.
 *
 * The non-empty tuple shape encodes the precondition: a resolver is
 * only ever invoked when at least one live entry survives the
 * tombstone sweep.
 */
export type Resolver<V> = (entries: readonly [ORMapEntry<V>, ...ORMapEntry<V>[]]) => ORMapEntry<V>;
export declare const ORMap: {
    readonly empty: <K, V>() => ORMap<K, V>;
    /** All keys whose untombstoned entry set is non-empty. */
    readonly keys: <K, V>(map: ORMap<K, V>) => readonly K[];
    /** Look up a key, resolving among surviving entries. */
    readonly get: <K, V>(map: ORMap<K, V>, key: K, resolve?: Resolver<V>) => V | undefined;
    /** Mint `(tag, value)` and bind to key. */
    readonly set: <K, V>(map: ORMap<K, V>, key: K, tag: Tag, value: V) => ORMap<K, V>;
    /** Tombstone every currently-observed tag for `key`. */
    readonly remove: <K, V>(map: ORMap<K, V>, key: K) => ORMap<K, V>;
    /** Entry-set union per key + tombstone union — the CRDT join. */
    readonly merge: <K, V>(a: ORMap<K, V>, b: ORMap<K, V>) => ORMap<K, V>;
    readonly equals: <K, V>(a: ORMap<K, V>, b: ORMap<K, V>, equalsV: (x: V, y: V) => boolean) => boolean;
};
//# sourceMappingURL=ORMap.d.ts.map