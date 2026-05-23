import { Schema } from "effect";
/** Who initiated a state-changing action. */
export declare const ActorSchema: Schema.Literals<readonly ["customer", "staff", "system"]>;
export type Actor = Schema.Schema.Type<typeof ActorSchema>;
export declare const TicketCommonSchema: Schema.Struct<{
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type TicketCommon = Schema.Schema.Type<typeof TicketCommonSchema>;
export declare const WaitingSchema: Schema.Struct<{
    readonly state: Schema.Literal<"Waiting">;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type Waiting = Schema.Schema.Type<typeof WaitingSchema>;
export declare const CalledSchema: Schema.Struct<{
    readonly state: Schema.Literal<"Called">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type Called = Schema.Schema.Type<typeof CalledSchema>;
/**
 * `PendingNoShow` (ADR-0074) sits between `Called` and the terminal
 * states. Staff hits 「来なかった」 → the ticket enters this state
 * and the customer receives a push prompt to choose between
 * 「遅れる」 (= Recall back to Waiting, or Reschedule for reservation)
 * and 「来ない」 (= Cancelled). After `markedAt + GRACE_TTL_MIN` with
 * no customer response, the DO alarm sweeps the ticket into `NoShow`.
 */
export declare const PendingNoShowSchema: Schema.Struct<{
    readonly state: Schema.Literal<"PendingNoShow">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly markedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type PendingNoShow = Schema.Schema.Type<typeof PendingNoShowSchema>;
export declare const ServedSchema: Schema.Struct<{
    readonly state: Schema.Literal<"Served">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly servedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly servedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type Served = Schema.Schema.Type<typeof ServedSchema>;
export declare const NoShowSchema: Schema.Struct<{
    readonly state: Schema.Literal<"NoShow">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly markedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type NoShow = Schema.Schema.Type<typeof NoShowSchema>;
export declare const CancelledSchema: Schema.Struct<{
    readonly state: Schema.Literal<"Cancelled">;
    readonly cancelledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly cancelledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly reason: Schema.String;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>;
export type Cancelled = Schema.Schema.Type<typeof CancelledSchema>;
export declare const TicketSchema: Schema.Union<readonly [Schema.Struct<{
    readonly state: Schema.Literal<"Waiting">;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>, Schema.Struct<{
    readonly state: Schema.Literal<"Called">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>, Schema.Struct<{
    readonly state: Schema.Literal<"PendingNoShow">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly markedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>, Schema.Struct<{
    readonly state: Schema.Literal<"Served">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly servedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly servedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>, Schema.Struct<{
    readonly state: Schema.Literal<"NoShow">;
    readonly calledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly calledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly markedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly markedBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>, Schema.Struct<{
    readonly state: Schema.Literal<"Cancelled">;
    readonly cancelledAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly cancelledBy: Schema.Literals<readonly ["customer", "staff", "system"]>;
    readonly reason: Schema.String;
    readonly id: Schema.brand<Schema.String, "TicketId">;
    readonly seq: Schema.Number;
    readonly lane: Schema.Literals<readonly ["walkIn", "priority", "reservation"]>;
    readonly displaySeq: Schema.Number;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
    readonly freeText: Schema.NullOr<Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>>;
    readonly issuedAt: Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>;
    readonly appointmentAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
    readonly checkedInAt: Schema.NullOr<Schema.decodeTo<Schema.declare<import("@js-temporal/polyfill").Temporal.Instant, import("@js-temporal/polyfill").Temporal.Instant>, Schema.String, never, never>>;
}>]>;
export type Ticket = Schema.Schema.Type<typeof TicketSchema>;
export type TicketState = Ticket["state"];
/**
 * Type-state phantom — `TicketT<S>` is the variant whose `state` arm
 * equals `S`. Call sites that have already narrowed state can pin the
 * type at compile time; mismatched commands fail to type-check rather
 * than fall to a runtime `InvalidStateTransition`.
 */
export type TicketT<S extends TicketState> = Extract<Ticket, {
    state: S;
}>;
/** The three terminal states with no outgoing transitions. */
export type TerminalTicketState = "Served" | "NoShow" | "Cancelled";
/** The three active (non-terminal) states with at least one outgoing transition. */
export type ActiveTicketState = "Waiting" | "Called" | "PendingNoShow";
export declare const TERMINAL_TICKET_STATES: readonly TerminalTicketState[];
export declare const ACTIVE_TICKET_STATES: readonly ActiveTicketState[];
export declare const isWaiting: (t: Ticket) => t is TicketT<"Waiting">;
export declare const isCalled: (t: Ticket) => t is TicketT<"Called">;
export declare const isPendingNoShow: (t: Ticket) => t is TicketT<"PendingNoShow">;
export declare const isServed: (t: Ticket) => t is TicketT<"Served">;
export declare const isNoShowState: (t: Ticket) => t is TicketT<"NoShow">;
export declare const isCancelled: (t: Ticket) => t is TicketT<"Cancelled">;
/** Whether a ticket is in a terminal state. */
export declare const isTerminal: (t: Ticket) => t is TicketT<TerminalTicketState>;
/** Whether a ticket is in an active (non-terminal) state. */
export declare const isActive: (t: Ticket) => t is TicketT<ActiveTicketState>;
//# sourceMappingURL=Ticket.d.ts.map