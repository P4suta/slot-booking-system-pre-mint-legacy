/**
 * ShopState as a CRDT semilattice (ADR-0081 part 3).
 *
 * The wire shape `ShopState` (per ADR-0081 part 2) keeps its
 * encoded-friendly arrays so existing clients decode unchanged.
 * `SemilatticeShopState` is the lifted internal representation a
 * multi-writer scenario will want: `tickets` is an
 * {@link ORMap}<TicketId, ProjectionEntry>, `laneCounts` is a
 * {@link GCounter}, `callableNow` is an {@link ORSet}<TicketId>,
 * `nextDeadline` is a max-monoid over `InstantOrInfty`, and
 * `vector` is the {@link VectorClock} that orders updates.
 *
 * `lift` projects a wire snapshot into the semilattice; `merge`
 * is the elementwise CRDT join; `materialize` flattens back to the
 * wire shape (the inverse on inputs that don't violate the entry's
 * lane / state invariants). Property tests pin the lattice laws —
 * associativity, commutativity, idempotency — over the composite
 * structure.
 *
 * Current consumer count: zero. The lattice ships for future use
 * (multi-replica reads, DR clones, browser-side merging once the
 * client caches richer state). The QueueShop DO is single-writer
 * (ADR-0053), so the existing in-place computation continues to
 * suffice — but the wire vector clock (S8) already carries the
 * happens-before information needed to swap representations
 * without changing the envelope.
 */
import { GCounter } from "../algorithms/GCounter.js";
import { type ORMap as ORMapT } from "../algorithms/ORMap.js";
import { type ORSet as ORSetT } from "../algorithms/ORSet.js";
import { type VectorClock as VectorClockT } from "../algorithms/VectorClock.js";
import type { ProjectionEntry, ShopState } from "./shopState.js";
/** Max-monoid over `string | null`; later (lexicographically) wins, `null` is the identity. */
export type Maximum<T> = {
    readonly value: T;
};
export type SemilatticeShopState = {
    readonly vector: VectorClockT;
    readonly tickets: ORMapT<string, ProjectionEntry>;
    readonly laneCounts: GCounter;
    readonly callableNow: ORSetT<string>;
    readonly nextDeadline: Maximum<string | null>;
};
/**
 * Project a wire snapshot into the semilattice. `siteId` tags every
 * mint event so subsequent merges treat the lift as one replica's
 * observation. Tags use a deterministic `siteId#index` shape so the
 * lift is idempotent in the structural-equality sense (the same wire
 * snapshot lifts to the same semilattice value).
 */
export declare const lift: (snap: ShopState, siteId: string) => SemilatticeShopState;
/** Elementwise CRDT join — the lattice's `⊔` operator. */
export declare const merge: (a: SemilatticeShopState, b: SemilatticeShopState) => SemilatticeShopState;
export declare const equals: (a: SemilatticeShopState, b: SemilatticeShopState) => boolean;
//# sourceMappingURL=semilattice.d.ts.map