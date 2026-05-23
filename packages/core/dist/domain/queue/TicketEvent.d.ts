import { Schema } from "effect";
export declare const IssuedEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"Issued">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type IssuedEvent = Schema.Schema.Type<typeof IssuedEventSchema>;
/**
 * `batchId` is set when the event was emitted as part of a
 * `CallBatch` action (ADR-0065): every member of the batch shares a
 * single freshly-minted `BatchId`, recoverable from the audit log
 * via `events.filter(e => e.type === "Called" && e.batchId === b)`.
 * Absent on `CallNext` and `CallSpecific`.
 */
export declare const CalledEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"Called">;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly batchId: Schema.optional<Schema.brand<Schema.String, "BatchId">>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type CalledEvent = Schema.Schema.Type<typeof CalledEventSchema>;
export declare const ServedEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"Served">;
    readonly servedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type ServedEvent = Schema.Schema.Type<typeof ServedEventSchema>;
export declare const NoShowedEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"NoShowed">;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type NoShowedEvent = Schema.Schema.Type<typeof NoShowedEventSchema>;
/**
 * Staff-driven `Called → PendingNoShow` transition (ADR-0074). The
 * staff member hits 「来なかった」 — the ticket enters a grace
 * window during which the customer can choose 「遅れる」 (Recall or
 * Reschedule) or 「来ない」 (Cancel). After `markedAt + GRACE_TTL_MIN`
 * the DO alarm sweeps the ticket into `NoShow`.
 */
export declare const PendingNoShowMarkedEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"PendingNoShowMarked">;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type PendingNoShowMarkedEvent = Schema.Schema.Type<typeof PendingNoShowMarkedEventSchema>;
export declare const CancelledEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"Cancelled">;
    readonly cancelledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly reason: Schema.String;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type CancelledEvent = Schema.Schema.Type<typeof CancelledEventSchema>;
/**
 * Staff withdrew a {@link CalledEvent}: the customer was called by
 * mistake and the ticket should be returned to the head of the
 * waiting queue (its `seq` is preserved by the projection so the
 * lattice's lowest-seq invariant is maintained). Distinct from
 * {@link CancelledEvent} — the ticket is still active and will be
 * re-called; the audit trail keeps both the original `Called` and
 * its `Recalled` so "なかったことに" never erases history.
 */
export declare const RecalledEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"Recalled">;
    readonly recalledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type RecalledEvent = Schema.Schema.Type<typeof RecalledEventSchema>;
/**
 * Customer-issued check-in for a reservation ticket (ADR-0068).
 * Fired when the customer hits the 「到着しました」 button on
 * `/ticket` after `now ≥ appointmentAt - 10min`. The transition is
 * `Waiting → Waiting`; the ticket gains `checkedInAt` so the audit /
 * no-show analytics layer can compare arrival vs. call-time without
 * a separate aggregate.
 */
export declare const CheckedInEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"CheckedIn">;
    readonly checkedInBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type CheckedInEvent = Schema.Schema.Type<typeof CheckedInEventSchema>;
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
export declare const RescheduledEventSchema: Schema.Struct<{
    readonly type: Schema.Literal<"Rescheduled">;
    readonly fromAppointmentAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly toAppointmentAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly rescheduledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>;
export type RescheduledEvent = Schema.Schema.Type<typeof RescheduledEventSchema>;
export declare const TicketEventSchema: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"Issued">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"Called">;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly batchId: Schema.optional<Schema.brand<Schema.String, "BatchId">>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"Served">;
    readonly servedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"NoShowed">;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"PendingNoShowMarked">;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"Cancelled">;
    readonly cancelledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly reason: Schema.String;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"Recalled">;
    readonly recalledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"CheckedIn">;
    readonly checkedInBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"Rescheduled">;
    readonly fromAppointmentAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly toAppointmentAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly rescheduledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketEventId">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly version: Schema.Literal<1>;
    readonly occurredAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly recordedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
}>]>;
export type TicketEvent = Schema.Schema.Type<typeof TicketEventSchema>;
export type TicketEventType = TicketEvent["type"];
export declare const ALL_TICKET_EVENT_TYPES: readonly TicketEventType[];
//# sourceMappingURL=TicketEvent.d.ts.map