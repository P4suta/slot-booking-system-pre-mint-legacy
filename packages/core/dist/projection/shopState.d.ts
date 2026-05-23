/**
 * ShopState — the projection wire shape (ADR-0061 / 0071 / 0075 /
 * 0081). Wire envelope v6 carries a {@link VectorClock} for
 * snapshot/delta gap detection and a `capability` discriminator
 * that selects between the anonymous (PII-free) and staff
 * (PII-bearing) frame variants. The server JSON.stringifies this
 * shape; the client mirrors it locally and merges deltas in place.
 *
 * `ProjectionEntry.state` is the {@link TicketState} literal union
 * (ADR-0081 part 2) — the prior `string` typing slipped through
 * any future state addition without a compile-time check.
 */
import type { VectorClock } from "../algorithms/VectorClock.js";
import type { TicketState } from "../domain/queue/Ticket.js";
export type FrameCapability = "anonymous" | "staff";
export type LaneCounts = {
    readonly walkIn: number;
    readonly priority: number;
    readonly reservation: number;
};
export type ProjectionEntry = {
    readonly id: string;
    readonly seq: number;
    readonly lane: "walkIn" | "priority" | "reservation";
    readonly displaySeq: number;
    readonly appointmentAt: string | null;
    readonly state: TicketState;
};
export type ShopState = {
    readonly v: 6;
    readonly waitingCount: number;
    readonly callableNowCount: number;
    readonly laneCounts: LaneCounts;
    readonly calling: readonly ProjectionEntry[];
    readonly serving: readonly ProjectionEntry[];
    readonly pendingNoShow: readonly ProjectionEntry[];
    readonly waitingPreview: readonly ProjectionEntry[];
    readonly nextReservationDeadline: string | null;
};
export type ArrayDelta = {
    readonly added?: readonly ProjectionEntry[];
    readonly removed?: readonly string[];
    readonly updated?: readonly ProjectionEntry[];
};
export type ShopStateDelta = {
    readonly waitingCount?: number;
    readonly callableNowCount?: number;
    readonly laneCounts?: LaneCounts;
    readonly nextReservationDeadline?: string | null;
    readonly calling?: ArrayDelta;
    readonly serving?: ArrayDelta;
    readonly pendingNoShow?: ArrayDelta;
    readonly waitingPreview?: ArrayDelta;
};
export type StaffProjectionEntry = ProjectionEntry & {
    readonly nameKana: string;
    readonly phoneLast4: string;
    readonly freeText: string | null;
};
export type StaffArrayDelta = {
    readonly added?: readonly StaffProjectionEntry[];
    readonly removed?: readonly string[];
    readonly updated?: readonly StaffProjectionEntry[];
};
export type StaffShopState = {
    readonly v: 6;
    readonly waitingCount: number;
    readonly callableNowCount: number;
    readonly laneCounts: LaneCounts;
    readonly calling: readonly StaffProjectionEntry[];
    readonly serving: readonly StaffProjectionEntry[];
    readonly pendingNoShow: readonly StaffProjectionEntry[];
    readonly waitingPreview: readonly StaffProjectionEntry[];
    /**
     * Recent terminal tickets (Served / Cancelled / NoShow) — the
     * staff Kanban exposes these as the 履歴 column. Sliced by `seq
     * desc` to 8 entries server-side so the staff client does not
     * need a separate trip for the recency tail.
     */
    readonly terminal: readonly StaffProjectionEntry[];
    readonly nextReservationDeadline: string | null;
};
export type StaffShopStateDelta = {
    readonly waitingCount?: number;
    readonly callableNowCount?: number;
    readonly laneCounts?: LaneCounts;
    readonly nextReservationDeadline?: string | null;
    readonly calling?: StaffArrayDelta;
    readonly serving?: StaffArrayDelta;
    readonly pendingNoShow?: StaffArrayDelta;
    readonly waitingPreview?: StaffArrayDelta;
    readonly terminal?: StaffArrayDelta;
};
export type FeedMessage = {
    readonly v: 6;
    readonly kind: "snapshot";
    readonly at: VectorClock;
    readonly capability: "anonymous";
    readonly snapshot: ShopState;
    readonly triggerTraceId?: string;
} | {
    readonly v: 6;
    readonly kind: "snapshot";
    readonly at: VectorClock;
    readonly capability: "staff";
    readonly snapshot: StaffShopState;
    readonly triggerTraceId?: string;
} | {
    readonly v: 6;
    readonly kind: "delta";
    readonly at: VectorClock;
    readonly since: VectorClock;
    readonly capability: "anonymous";
    readonly delta: ShopStateDelta;
    readonly triggerTraceId?: string;
} | {
    readonly v: 6;
    readonly kind: "delta";
    readonly at: VectorClock;
    readonly since: VectorClock;
    readonly capability: "staff";
    readonly delta: StaffShopStateDelta;
    readonly triggerTraceId?: string;
};
/**
 * Compute the minimal delta from `prev` to `next`. Returns the
 * delta envelope; if `prev` and `next` are byte-identical the
 * returned delta is the empty object `{}` (the caller can skip the
 * broadcast). The diff is per-field minimal: primitives only
 * appear when they changed; arrays only appear when they have at
 * least one add / remove / update.
 */
export declare const computeShopStateDelta: (prev: ShopState, next: ShopState) => ShopStateDelta;
/**
 * Apply a delta to a snapshot. Returns a new ShopState with the
 * delta merged in. Idempotent: applying an empty delta returns a
 * structurally-equal snapshot. Used by the web client to advance
 * its local mirror, and by core property tests to pin
 * `applyDelta(prev, computeDelta(prev, next)) ≡ next`.
 */
export declare const applyShopStateDelta: (snap: ShopState, delta: ShopStateDelta) => ShopState;
/** Whether a delta carries any actual changes. */
export declare const isEmptyShopStateDelta: (d: ShopStateDelta) => boolean;
export declare const computeStaffShopStateDelta: (prev: StaffShopState, next: StaffShopState) => StaffShopStateDelta;
export declare const applyStaffShopStateDelta: (snap: StaffShopState, delta: StaffShopStateDelta) => StaffShopState;
export declare const isEmptyStaffShopStateDelta: (d: StaffShopStateDelta) => boolean;
//# sourceMappingURL=shopState.d.ts.map