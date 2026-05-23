import { Schema } from "effect";
const metadataOf = (e) => e.constructor;
/* -------------------------------------------------------------------------- */
/* Validation errors — boundary parsing failed.                                */
/* -------------------------------------------------------------------------- */
export class InvalidPhoneLast4Error extends Schema.TaggedErrorClass()("InvalidPhoneLast4", { reason: Schema.String }) {
    static code = "E_VAL_PHONE_LAST4";
    static severity = "validation";
}
export class InvalidNameKanaError extends Schema.TaggedErrorClass()("InvalidNameKana", { reason: Schema.String }) {
    static code = "E_VAL_NAME_KANA";
    static severity = "validation";
}
export class InvalidFreeTextError extends Schema.TaggedErrorClass()("InvalidFreeText", { reason: Schema.String }) {
    static code = "E_VAL_FREE_TEXT";
    static severity = "validation";
}
export class InvalidBusinessTimeZoneError extends Schema.TaggedErrorClass()("InvalidBusinessTimeZone", { value: Schema.String }) {
    static code = "E_VAL_BUSINESS_TZ";
    static severity = "validation";
}
export class InvalidEntityIdError extends Schema.TaggedErrorClass()("InvalidEntityId", {
    expectedPrefix: Schema.String,
    received: Schema.String,
}) {
    static code = "E_VAL_ENTITY_ID";
    static severity = "validation";
}
export const MissingStaffCapabilityReasonSchema = Schema.Literals([
    "absent",
    "malformed",
    "wrong_kind",
]);
/**
 * The request did not present a valid `StaffCapability`. Covers the four
 * causes the boundary cannot distinguish without leaking auth detail:
 * missing header, malformed envelope (base64 / JSON parse), invalid
 * Schema shape, and capability tag other than `StaffCapability`. Lack
 * of *scope* on an otherwise-valid `StaffCapability` is a domain rule
 * error (`InsufficientCapability`), not this one.
 */
export class MissingStaffCapabilityError extends Schema.TaggedErrorClass()("MissingStaffCapability", { reason: MissingStaffCapabilityReasonSchema }) {
    static code = "E_VAL_MISSING_STAFF_CAPABILITY";
    static severity = "validation";
}
/* -------------------------------------------------------------------------- */
/* Domain errors — business rule violations.                                   */
/* -------------------------------------------------------------------------- */
/**
 * The customer's handle (phoneLast4) did not match the ticket's stored
 * value. Defends against ticket-id enumeration: an attacker who guesses
 * a valid id still cannot mutate the ticket without the matching weak
 * factor.
 */
export class PhoneMismatchError extends Schema.TaggedErrorClass()("PhoneMismatch", {}) {
    static code = "E_DOM_PHONE_MISMATCH";
    static severity = "domain";
}
/**
 * Domain-level "the ticket the customer asked about does not exist".
 * Distinct from {@link AggregateNotFoundError} which is the storage
 * port's hard miss. The use case maps the latter to the former when
 * the missed lookup is part of an authenticated customer flow.
 */
export class TicketNotFoundError extends Schema.TaggedErrorClass()("TicketNotFound", {}) {
    static code = "E_DOM_TICKET_NOT_FOUND";
    static severity = "domain";
}
/**
 * The "next ticket" command was issued but no `Waiting` ticket exists
 * to call. The staff dashboard prevents this from being clickable;
 * the error covers the race window where two staff actions hit at
 * once and the projection updates between read and write.
 */
export class QueueEmptyError extends Schema.TaggedErrorClass()("QueueEmpty", {}) {
    static code = "E_DOM_QUEUE_EMPTY";
    static severity = "domain";
}
/**
 * The ticket has already reached the `Cancelled` terminal state and
 * does not accept further commands.
 */
export class AlreadyCancelledError extends Schema.TaggedErrorClass()("AlreadyCancelled", {}) {
    static code = "E_DOM_ALREADY_CANCELLED";
    static severity = "domain";
}
/**
 * The ticket has already reached the `Served` terminal state and does
 * not accept further commands.
 */
export class AlreadyCompletedError extends Schema.TaggedErrorClass()("AlreadyCompleted", {}) {
    static code = "E_DOM_ALREADY_COMPLETED";
    static severity = "domain";
}
/**
 * The ticket has already reached the `NoShow` terminal state and does
 * not accept further commands.
 */
export class AlreadyNoShowError extends Schema.TaggedErrorClass()("AlreadyNoShow", {}) {
    static code = "E_DOM_ALREADY_NO_SHOW";
    static severity = "domain";
}
/**
 * A command tried to apply a transition that the current state does not
 * accept (e.g. `MarkServed` while `Waiting`). Carries the offending
 * state and command names so log readers can read the failed edge off
 * the `(state, command) → next` lattice without reconstructing context.
 */
export class InvalidStateTransitionError extends Schema.TaggedErrorClass()("InvalidStateTransition", {
    from: Schema.String,
    command: Schema.String,
}) {
    static code = "E_DOM_INVALID_TRANSITION";
    static severity = "domain";
}
/**
 * The bearer's capability does not satisfy the command's requirements
 * — typically a `StaffCapability` whose `scopes` do not include the
 * scope the command needs. The `_tag` enum at the schema level filters
 * out the obvious cases (a Customer cannot issue staff-only commands);
 * this error covers the residual scope-membership check inside `apply`.
 */
export class InsufficientCapabilityError extends Schema.TaggedErrorClass()("InsufficientCapability", {
    required: Schema.String,
    capability: Schema.String,
}) {
    static code = "E_DOM_INSUFFICIENT_CAPABILITY";
    static severity = "domain";
}
/**
 * A `RescheduleTicket` command targets a ticket whose lane is not
 * `reservation`. Per ADR-0070 reschedule applies only to
 * reservation-lane tickets — walk-in / priority tickets carry no
 * `appointmentAt` and the boundary check rejects them.
 */
export class LaneMismatchError extends Schema.TaggedErrorClass()("LaneMismatch", {
    ticketLane: Schema.String,
    targetLane: Schema.String,
}) {
    static code = "E_DOM_LANE_MISMATCH";
    static severity = "domain";
}
/**
 * A booking attempt landed on a slot whose capacity is already
 * fully consumed by Waiting / Called tickets. ADR-0066
 * makes the slot capacity guard a single-writer DO check, so the
 * error covers the genuine race between concurrent issuers (the
 * second arrival wins the round-trip but loses the bucket).
 */
export class SlotFullError extends Schema.TaggedErrorClass()("SlotFull", {
    date: Schema.String,
    bucketId: Schema.Number,
    granularity: Schema.Number,
    capacity: Schema.Number,
}) {
    static code = "E_DOM_SLOT_FULL";
    static severity = "domain";
}
/**
 * A booking attempt named a slot whose `appointmentAt` is before
 * `now`. ADR-0066 requires reservations to be in the future
 * (otherwise the next-callable selector would fire immediately
 * and the customer's expectation of a slot is violated).
 */
export class SlotInPastError extends Schema.TaggedErrorClass()("SlotInPast", {
    appointmentAt: Schema.String,
}) {
    static code = "E_DOM_SLOT_IN_PAST";
    static severity = "domain";
}
/**
 * An issue command landed in the reservation lane without an
 * `appointmentAt`. ADR-0066's invariant
 * (`lane === "reservation" ⇔ appointmentAt !== null`) is enforced
 * by the use-case rather than by `Schema` so this error covers
 * the boundary-bypass surface (e.g. internal reissue paths).
 */
export class AppointmentRequiredForReservationLaneError extends Schema.TaggedErrorClass()("AppointmentRequiredForReservationLane", {}) {
    static code = "E_DOM_APPOINTMENT_REQUIRED";
    static severity = "domain";
}
/**
 * A check-in command arrived before the customer's slot window
 * opened. ADR-0068 sets the threshold at `appointmentAt - 10min`;
 * the error carries both instants so the client can render
 * "あと N 分で受付開始" without an extra round-trip.
 */
export class CheckInTooEarlyError extends Schema.TaggedErrorClass()("CheckInTooEarly", {
    appointmentAt: Schema.String,
    now: Schema.String,
}) {
    static code = "E_DOM_CHECK_IN_TOO_EARLY";
    static severity = "domain";
}
/* -------------------------------------------------------------------------- */
/* Infrastructure errors — storage / concurrency failures surfaced by ports.   */
/* -------------------------------------------------------------------------- */
/**
 * An aggregate id has no recorded events and no snapshot. Distinct from
 * domain-level "the ticket the user asked about does not exist" —
 * `AggregateNotFoundError` is raised by the `EventSourcedRepository.load`
 * port when the underlying storage has no entry for the requested id
 * (e.g. invalid id, purged aggregate).
 */
export class AggregateNotFoundError extends Schema.TaggedErrorClass()("AggregateNotFound", {}) {
    static code = "E_INF_AGG_NOT_FOUND";
    static severity = "infrastructure";
}
/**
 * Optimistic-concurrency check failed at `EventSourcedRepository.save`:
 * caller's `expected` revision does not match the storage's current
 * revision (another writer slipped in). Caller should re-read via
 * `load` and retry, or surface a 409 to the user.
 */
export class ConcurrencyError extends Schema.TaggedErrorClass()("Concurrency", {
    expected: Schema.Number,
    actual: Schema.Number,
}) {
    static code = "E_INF_CONCURRENCY";
    static severity = "infrastructure";
}
/**
 * Generic storage failure — disk I/O error, schema drift, txn aborted,
 * `D1Database` rejected the batch, etc. `reason` is an operator-facing
 * string (never PII). `cause` is a first-class field carrying the
 * underlying defect or rejected error so log sinks can unfold it; it
 * is the *only* error class with a cause field, because production code
 * only ever attaches a cause at storage / RPC boundary sites.
 */
export class StorageError extends Schema.TaggedErrorClass()("Storage", {
    reason: Schema.String,
    cause: Schema.optional(Schema.Unknown),
}) {
    static code = "E_INF_STORAGE";
    static severity = "infrastructure";
}
/**
 * Rate-limit emitted by `rateLimitMiddleware` when the Cloudflare
 * binding rejects a request. Previously wire emit was an inline
 * `{ _tag: "RateLimited" }` object outside the `DomainError` union —
 * the TypeScript type contract was broken and `STATUS_BY_TAG`
 * exhaustiveness checks slipped past. ADR-0100 (A4) lifts it to a
 * first-class TaggedError so error-tag mapping is total.
 *
 * `namespace` carries the offending RL_* binding name so log /
 * dashboard consumers can attribute the throttle.
 */
export class RateLimitedError extends Schema.TaggedErrorClass()("RateLimited", {
    namespace: Schema.String,
}) {
    static code = "E_INF_RATE_LIMITED";
    static severity = "infrastructure";
}
/* -------------------------------------------------------------------------- */
/* Helpers.                                                                    */
/* -------------------------------------------------------------------------- */
export const codeOf = (e) => metadataOf(e).code;
export const severityOf = (e) => metadataOf(e).severity;
const extractCausePreview = (raw) => {
    if (raw instanceof Error)
        return { name: raw.name, message: raw.message };
    return undefined;
};
const INFRASTRUCTURE_FIELDS = new Set(["_tag", "cause"]);
const dataOf = (e) => {
    const view = e;
    return Object.fromEntries(Object.keys(metadataOf(e).fields)
        .filter((key) => !INFRASTRUCTURE_FIELDS.has(key))
        .map((key) => [key, view[key]]));
};
export const toLogPayload = (e, options = {}) => {
    const payload = {
        _tag: e._tag,
        code: codeOf(e),
        severity: severityOf(e),
        data: dataOf(e),
    };
    if (options.traceId !== undefined)
        payload.traceId = options.traceId;
    if (e._tag === "Storage") {
        const preview = extractCausePreview(e.cause);
        if (preview !== undefined)
            payload.cause = preview;
    }
    return payload;
};
/* -------------------------------------------------------------------------- */
/* Compile-time class-side contract registry.                                  */
/* -------------------------------------------------------------------------- */
/**
 * Every concrete error class carries the {@link ErrorClass}
 * class-side contract (`code`, `severity`, `fields`) AND extends
 * `Schema.TaggedErrorClass` so the class itself is a `Schema.Top`.
 * The tuple keeps both views: the Schema.Union codec below reads
 * the structural side, `codeOf` / `severityOf` read the metadata
 * side via {@link metadataOf}.
 */
export const errorClassRegistry = [
    InvalidPhoneLast4Error,
    InvalidNameKanaError,
    InvalidFreeTextError,
    InvalidBusinessTimeZoneError,
    InvalidEntityIdError,
    MissingStaffCapabilityError,
    PhoneMismatchError,
    TicketNotFoundError,
    QueueEmptyError,
    AlreadyCancelledError,
    AlreadyCompletedError,
    AlreadyNoShowError,
    InvalidStateTransitionError,
    InsufficientCapabilityError,
    LaneMismatchError,
    SlotFullError,
    SlotInPastError,
    AppointmentRequiredForReservationLaneError,
    CheckInTooEarlyError,
    AggregateNotFoundError,
    ConcurrencyError,
    StorageError,
    RateLimitedError,
];
export const DomainErrorSchema = Schema.Union(errorClassRegistry).pipe(Schema.toTaggedUnion("_tag"));
//# sourceMappingURL=Errors.js.map