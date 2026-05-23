import { Temporal } from "@js-temporal/polyfill";
import type { TicketId } from "../types/EntityId.js";
import type { BusinessTimeZone } from "../value-objects/BusinessTimeZone.js";
import { type CustomerHandle } from "../value-objects/CustomerHandle.js";
import { type Lane } from "./Lane.js";
import { type Slot } from "./Slot.js";
import { type Called, type PendingNoShow, type Ticket, type Waiting } from "./Ticket.js";
import type { TicketEvent } from "./TicketEvent.js";
/**
 * Read-model snapshot derived from the append-only ticket-event log
 * (ADR-0051 / ADR-0059). The snapshot is a left-fold over the event
 * sequence — `replay(events) ≡ events.reduce(applyEvent, empty)` —
 * so the queue's "truth" lives in the log, and the snapshot is what
 * downstream projection consumers (the staff dashboard, the customer
 * page, the operator audit) read.
 *
 * Per ADR-0062 the queue is partitioned into lanes (`walkIn /
 * priority / reservation`); per ADR-0065 each ticket carries a
 * per-lane `displaySeq` assigned at Issue time. The derived helpers
 * below read both: `head(snap)` consumes lanes in the preferred-chain
 * order, `headOfLane` consumes a single lane.
 *
 * The replay is a **monoid homomorphism** over the free monoid on
 * events: `replay(xs ++ ys) = applyMany(replay(xs), ys)`. The
 * `homomorphism.test.ts` property test pins this invariant directly.
 */
export type QueueSnapshot = {
    readonly tickets: ReadonlyMap<TicketId, Ticket>;
};
/** Empty snapshot — the fold's identity element. */
export declare const empty: QueueSnapshot;
/**
 * The per-step transition the fold runs. Snapshot-level shell over
 * the pure {@link transitFromEvent} partial function: load the
 * prior ticket, compute the next via the transition table, and
 * persist it to a new snapshot only when the transition is defined
 * (i.e. returns non-`null`). The "no-op on bad input" semantics
 * preserved here is what makes `applyMany` total over arbitrary
 * event sequences without bubbling decode-time validation errors
 * into replay.
 */
export declare const applyEvent: (snap: QueueSnapshot, event: TicketEvent) => QueueSnapshot;
/**
 * Replay an event sequence into a snapshot. `replay([])` is `empty`;
 * `replay(events)` is `events.reduce(applyEvent, empty)`. The result
 * is the canonical projection consumers query.
 */
export declare const replay: (events: readonly TicketEvent[]) => QueueSnapshot;
/**
 * Apply a sequence of events to an existing snapshot. The two-arg
 * variant is the monoid action, used by the property test that pins
 * `replay(xs ++ ys) = applyMany(replay(xs), ys)`.
 */
export declare const applyMany: (snap: QueueSnapshot, events: readonly TicketEvent[]) => QueueSnapshot;
/**
 * The Waiting head of the given lane — the ticket with the lowest
 * `displaySeq` among Waiting tickets in that lane. Returns `null`
 * when the lane has no Waiting ticket.
 */
export declare const headOfLane: (snap: QueueSnapshot, lane: Lane) => Waiting | null;
/**
 * The first lane along {@link PREFERRED_LANE_CHAIN} that has a
 * Waiting ticket, or `null` when every lane is empty. The chain is
 * `priority > walkIn > reservation` (ADR-0062).
 *
 * Legacy alias retained for callers that pre-date ADR-0067; new
 * call sites should use {@link firstLaneWithCallable} which adds
 * the time-aware EDF rule for the reservation lane head.
 */
export declare const firstLaneWithWaiting: (snap: QueueSnapshot) => Lane | null;
/**
 * Reservation-lane Waiting tickets, sorted by `appointmentAt` asc.
 * Tickets whose `appointmentAt` is null (defensive: should not
 * occur given ADR-0066's `lane === "reservation" ⇔ appointmentAt
 * !== null` invariant) are dropped; the EDF check has nothing to
 * do with them anyway.
 *
 * Used by {@link firstLaneWithCallable} to identify the next
 * deadline candidate, and by the staff Kanban (ADR-0068) to render
 * the per-card slot-time chip in slot order.
 */
export declare const reservationsByDeadline: (snap: QueueSnapshot) => readonly Waiting[];
/**
 * ADR-0067 — time-aware lane chain.
 *
 * Returns the first lane whose head is *callable* now: the
 * reservation-lane head with `appointmentAt ≤ now + grace` wins
 * over the static priority chain; otherwise falls through to
 * `priority > walkIn > reservation`. Returns `null` only when the
 * snapshot has no Waiting ticket at all.
 *
 * `grace = 0` and reservation tickets without `appointmentAt`
 * degenerate to {@link firstLaneWithWaiting}.
 */
export declare const firstLaneWithCallable: (snap: QueueSnapshot, now: Temporal.Instant, grace: Temporal.Duration) => Lane | null;
/**
 * The next-callable Waiting ticket. Composes
 * {@link firstLaneWithCallable} with the matching head selector:
 * the reservation lane head is the **earliest-`appointmentAt`**
 * Waiting (EDF semantics from ADR-0067), not the lowest
 * `displaySeq` — operators expect the next-deadline reservation,
 * not the order in which reservation tickets were issued.
 *
 * Walk-in / priority lane heads keep ADR-0065's `displaySeq`-min
 * behaviour. Returns `null` when the snapshot has no Waiting ticket.
 */
export declare const nextCallable: (snap: QueueSnapshot, now: Temporal.Instant, grace: Temporal.Duration) => Waiting | null;
/**
 * ADR-0066 — slot capacity bookkeeping.
 *
 * Counts the Waiting / Called / Serving tickets whose
 * `appointmentAt` equals the slot's `startAt` (the canonical
 * bucket boundary in the business time zone). Used by the
 * IssueTicket usecase as the capacity guard before applying the
 * Issued transition: `slotOccupancy(snap, slot, tz) >= slot.capacity`
 * rejects with `SlotFullError`.
 *
 * Cancelled / NoShow / Served / Marked tickets are not counted —
 * those states release the slot.
 */
export declare const slotOccupancy: (snap: QueueSnapshot, slot: Slot, tz: BusinessTimeZone) => number;
/**
 * Slot occupancy with one specific ticket virtually removed
 * (ADR-0070). Used by `RescheduleTicket` to check whether the new
 * slot has capacity *after* releasing the ticket's current slot.
 * Without the exclusion a reschedule onto the same slot (or onto
 * one that the ticket already "occupies" from a prior failed
 * write) would always trip the capacity guard.
 *
 * If `excludeTicketId` is not in the snapshot the result equals
 * `slotOccupancy(snap, slot, tz)`.
 */
export declare const occupancyExcludingSelf: (snap: QueueSnapshot, excludeTicketId: TicketId, slot: Slot, tz: BusinessTimeZone) => number;
/**
 * The next ticket to call. When `lane` is supplied returns
 * {@link headOfLane}; otherwise follows the preferred-lane chain
 * and returns the head of the first non-empty lane. Returns `null`
 * when the request lane (or every lane) is empty.
 */
export declare const head: (snap: QueueSnapshot, lane?: Lane) => Waiting | null;
/**
 * The lowest-`displaySeq` Called ticket — the ticket the customer-
 * facing page treats as "currently being called or served" (ADR-0073
 * dropped the explicit Serving variant; the Kanban "対応中" badge is
 * a projection-time hint, not a domain state). Returns `null` when
 * no ticket is in Called.
 */
export declare const currentlyServing: (snap: QueueSnapshot) => Called | null;
/**
 * All tickets in the given lane (or every lane when omitted) that
 * are currently Called, sorted by `displaySeq`.
 */
export declare const callingTickets: (snap: QueueSnapshot, lane?: Lane) => readonly Called[];
/**
 * All tickets in PendingNoShow (the grace window opened by staff
 * 「来なかった」 — ADR-0074), sorted by `displaySeq`. The staff
 * Kanban renders these in a dedicated 「催促中」 column with the
 * remaining TTL countdown.
 */
export declare const pendingNoShowTickets: (snap: QueueSnapshot, lane?: Lane) => readonly PendingNoShow[];
/**
 * All Waiting tickets in the given lane (or every lane when
 * omitted), sorted by `displaySeq`. The customer-facing position
 * helper and the staff Kanban Waiting column read this directly.
 */
export declare const waitingTickets: (snap: QueueSnapshot, lane?: Lane) => readonly Waiting[];
/**
 * Position of `ticketId` **within its lane**: 0 = next-in-lane,
 * 1 = one ahead, etc. Returns `null` if the ticket is not currently
 * Waiting. Cross-lane position (the customer's wait-experience over
 * the preferred chain) is reported by {@link globalPositionOf}.
 */
export declare const positionOf: (snap: QueueSnapshot, ticketId: TicketId) => number | null;
/**
 * Customer-experience position over the preferred-lane chain
 * (ADR-0062): the count of Waiting tickets in upstream lanes plus
 * the count ahead of `ticketId` in its own lane. Returns `null`
 * when the ticket is not Waiting.
 */
export declare const globalPositionOf: (snap: QueueSnapshot, ticketId: TicketId) => number | null;
/** Count of Waiting tickets in the given lane (or globally). */
export declare const waitingCount: (snap: QueueSnapshot, lane?: Lane) => number;
/**
 * The next-`displaySeq` an Issue should assign within `lane`. The
 * use case computes this off the in-memory projection and embeds it
 * in the `Issued` event payload so the projection can fold it
 * verbatim.
 */
export declare const nextDisplaySeqInLane: (snap: QueueSnapshot, lane: Lane) => number;
/**
 * A ticket "holds" the customer's handle while in any of the
 * pre-terminal states (Waiting / Called / PendingNoShow).
 * `CheckedIn` is an audit field on top of `Waiting`, not a state,
 * so it does not appear here. Once a ticket transitions to
 * `Served / Cancelled / NoShow` the handle is released and may be
 * re-used by a fresh issue.
 */
export declare const isActiveForHandle: (t: Ticket) => boolean;
/**
 * `(nameKana, phoneLast4)` is enforced as the **active-set primary key**
 * (ADR-0069). A second issue with the same pair while a prior ticket
 * is still active is an *idempotent merge*: the caller observes the
 * existing ticket instead of minting a new one. The same lookup
 * underpins the customer recovery flow (`GET /tickets/by-handle`),
 * so the two paths share one projection helper.
 *
 * Equality goes through `equalsCustomerHandle` (constant-time per
 * field, ADR-0058) — the iteration order leaks "how many actives
 * precede the match" but not "which kana is in the queue", and the
 * caller is rate-limited (RL_VERIFY, 30/min/IP, ADR-0069 §Trade-offs).
 */
export declare const findActiveByHandle: (snap: QueueSnapshot, handle: CustomerHandle) => Ticket | null;
//# sourceMappingURL=projection.d.ts.map