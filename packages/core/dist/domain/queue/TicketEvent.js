import { Schema } from "effect";
import { BatchIdSchema, TicketEventIdSchema, TicketIdSchema } from "../types/EntityId.js";
import { InstantSchema } from "../types/Temporal.js";
import { FreeTextSchema } from "../value-objects/FreeText.js";
import { NameKanaSchema } from "../value-objects/NameKana.js";
import { PhoneLast4Schema } from "../value-objects/PhoneLast4.js";
import { LaneSchema } from "./Lane.js";
import { ActorSchema } from "./Ticket.js";
/* -------------------------------------------------------------------------- */
/* Bitemporal base                                                             */
/* -------------------------------------------------------------------------- */
/**
 * Every ticket event carries identity (`id`, `ticketId`), schema
 * version, and the bitemporal pair (`occurredAt` / `recordedAt`)
 * established under ADR-0032 / ADR-0051. `occurredAt = recordedAt`
 * for online flows; the pair only diverges when a use case back-
 * dates a transition (e.g. the system-issued no-show sweep).
 */
const TicketEventBaseFields = {
    id: TicketEventIdSchema,
    ticketId: TicketIdSchema,
    version: Schema.Literal(1),
    occurredAt: InstantSchema,
    recordedAt: InstantSchema,
};
/* -------------------------------------------------------------------------- */
/* Event variants                                                              */
/* -------------------------------------------------------------------------- */
export const IssuedEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("Issued"),
    seq: Schema.Number,
    lane: LaneSchema,
    displaySeq: Schema.Number,
    nameKana: NameKanaSchema,
    phoneLast4: PhoneLast4Schema,
    freeText: Schema.NullOr(FreeTextSchema),
    appointmentAt: Schema.NullOr(InstantSchema),
});
/**
 * `batchId` is set when the event was emitted as part of a
 * `CallBatch` action (ADR-0065): every member of the batch shares a
 * single freshly-minted `BatchId`, recoverable from the audit log
 * via `events.filter(e => e.type === "Called" && e.batchId === b)`.
 * Absent on `CallNext` and `CallSpecific`.
 */
export const CalledEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("Called"),
    calledBy: ActorSchema,
    batchId: Schema.optional(BatchIdSchema),
});
export const ServedEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("Served"),
    servedBy: ActorSchema,
});
export const NoShowedEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("NoShowed"),
    markedBy: ActorSchema,
});
/**
 * Staff-driven `Called → PendingNoShow` transition (ADR-0074). The
 * staff member hits 「来なかった」 — the ticket enters a grace
 * window during which the customer can choose 「遅れる」 (Recall or
 * Reschedule) or 「来ない」 (Cancel). After `markedAt + GRACE_TTL_MIN`
 * the DO alarm sweeps the ticket into `NoShow`.
 */
export const PendingNoShowMarkedEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("PendingNoShowMarked"),
    markedBy: ActorSchema,
});
export const CancelledEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("Cancelled"),
    cancelledBy: ActorSchema,
    reason: Schema.String,
});
/**
 * Staff withdrew a {@link CalledEvent}: the customer was called by
 * mistake and the ticket should be returned to the head of the
 * waiting queue (its `seq` is preserved by the projection so the
 * lattice's lowest-seq invariant is maintained). Distinct from
 * {@link CancelledEvent} — the ticket is still active and will be
 * re-called; the audit trail keeps both the original `Called` and
 * its `Recalled` so "なかったことに" never erases history.
 */
export const RecalledEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("Recalled"),
    recalledBy: ActorSchema,
});
/**
 * Customer-issued check-in for a reservation ticket (ADR-0068).
 * Fired when the customer hits the 「到着しました」 button on
 * `/ticket` after `now ≥ appointmentAt - 10min`. The transition is
 * `Waiting → Waiting`; the ticket gains `checkedInAt` so the audit /
 * no-show analytics layer can compare arrival vs. call-time without
 * a separate aggregate.
 */
export const CheckedInEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("CheckedIn"),
    checkedInBy: ActorSchema,
});
/**
 * Reservation reschedule — `appointmentAt` atomic swap (ADR-0070).
 * Same ticketId / seq / handle; only the booked slot moves. Fired
 * when the customer or staff issues
 * `POST /api/v1/tickets/:id/reschedule`. The projection updates the
 * Ticket's `appointmentAt` in place and (transitively) the slot
 * occupancy on both the old and the new slot.
 *
 * Allowed on `state ∈ {Waiting, Called}` and `lane ===
 * "reservation"`; walk-in / priority tickets carry `appointmentAt
 * === null` by lane invariant and are not rescheduleable. The
 * audit-log keeps both `from` and `to` so a no-show analysis can
 * follow the customer's slot history without joining external
 * tables.
 */
export const RescheduledEventSchema = Schema.Struct({
    ...TicketEventBaseFields,
    type: Schema.Literal("Rescheduled"),
    fromAppointmentAt: InstantSchema,
    toAppointmentAt: InstantSchema,
    rescheduledBy: ActorSchema,
});
/* -------------------------------------------------------------------------- */
/* Top-level union                                                             */
/* -------------------------------------------------------------------------- */
export const TicketEventSchema = Schema.Union([
    IssuedEventSchema,
    CalledEventSchema,
    ServedEventSchema,
    NoShowedEventSchema,
    PendingNoShowMarkedEventSchema,
    CancelledEventSchema,
    RecalledEventSchema,
    CheckedInEventSchema,
    RescheduledEventSchema,
]);
export const ALL_TICKET_EVENT_TYPES = [
    "Issued",
    "Called",
    "Served",
    "NoShowed",
    "PendingNoShowMarked",
    "Cancelled",
    "Recalled",
    "CheckedIn",
    "Rescheduled",
];
//# sourceMappingURL=TicketEvent.js.map