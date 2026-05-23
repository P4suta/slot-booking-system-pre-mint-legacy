import { Schema } from "effect";
import type { TraceId } from "./TraceId.js";
/**
 * Severity classification surfaced alongside the stable error code.
 *   - `"validation"`: boundary parsing failure (input shape rejected)
 *   - `"domain"`: business-rule violation (transition disallowed, lookup miss)
 *   - `"infrastructure"`: storage / concurrency failure (race detected, txn aborted)
 *
 * The classification feeds HTTP status mapping and log routing (operator
 * dashboards split on severity).
 */
export type ErrorSeverity = "validation" | "domain" | "infrastructure";
/**
 * Constructor-side metadata every concrete error class must declare. The
 * pair `(code, severity)` lives on the class (not the instance), so the
 * tag → code / tag → severity mapping is co-located with the error
 * definition itself rather than in a separate lookup table.
 */
export type ErrorClassMetadata = {
    readonly code: string;
    readonly severity: ErrorSeverity;
};
/**
 * Structural shape of `e.constructor` for every domain error class. A
 * tagged error class extends `Schema.TaggedError`'s class factory, so
 * the constructor exposes both the `Schema.fields` table and the
 * {@link ErrorClassMetadata} `code` / `severity` declared at the leaf
 * class.
 */
export type ErrorClass = ErrorClassMetadata & {
    readonly fields: Readonly<Record<string, unknown>>;
};
declare const InvalidPhoneLast4Error_base: Schema.Class<InvalidPhoneLast4Error, Schema.TaggedStruct<"InvalidPhoneLast4", {
    readonly reason: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class InvalidPhoneLast4Error extends InvalidPhoneLast4Error_base {
    static readonly code = "E_VAL_PHONE_LAST4";
    static readonly severity: ErrorSeverity;
}
declare const InvalidNameKanaError_base: Schema.Class<InvalidNameKanaError, Schema.TaggedStruct<"InvalidNameKana", {
    readonly reason: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class InvalidNameKanaError extends InvalidNameKanaError_base {
    static readonly code = "E_VAL_NAME_KANA";
    static readonly severity: ErrorSeverity;
}
declare const InvalidFreeTextError_base: Schema.Class<InvalidFreeTextError, Schema.TaggedStruct<"InvalidFreeText", {
    readonly reason: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class InvalidFreeTextError extends InvalidFreeTextError_base {
    static readonly code = "E_VAL_FREE_TEXT";
    static readonly severity: ErrorSeverity;
}
declare const InvalidBusinessTimeZoneError_base: Schema.Class<InvalidBusinessTimeZoneError, Schema.TaggedStruct<"InvalidBusinessTimeZone", {
    readonly value: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class InvalidBusinessTimeZoneError extends InvalidBusinessTimeZoneError_base {
    static readonly code = "E_VAL_BUSINESS_TZ";
    static readonly severity: ErrorSeverity;
}
declare const InvalidEntityIdError_base: Schema.Class<InvalidEntityIdError, Schema.TaggedStruct<"InvalidEntityId", {
    readonly expectedPrefix: Schema.String;
    readonly received: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class InvalidEntityIdError extends InvalidEntityIdError_base {
    static readonly code = "E_VAL_ENTITY_ID";
    static readonly severity: ErrorSeverity;
}
export declare const MissingStaffCapabilityReasonSchema: Schema.Literals<readonly ["absent", "malformed", "wrong_kind"]>;
export type MissingStaffCapabilityReason = Schema.Schema.Type<typeof MissingStaffCapabilityReasonSchema>;
declare const MissingStaffCapabilityError_base: Schema.Class<MissingStaffCapabilityError, Schema.TaggedStruct<"MissingStaffCapability", {
    readonly reason: Schema.Literals<readonly ["absent", "malformed", "wrong_kind"]>;
}>, import("effect/Cause").YieldableError>;
/**
 * The request did not present a valid `StaffCapability`. Covers the four
 * causes the boundary cannot distinguish without leaking auth detail:
 * missing header, malformed envelope (base64 / JSON parse), invalid
 * Schema shape, and capability tag other than `StaffCapability`. Lack
 * of *scope* on an otherwise-valid `StaffCapability` is a domain rule
 * error (`InsufficientCapability`), not this one.
 */
export declare class MissingStaffCapabilityError extends MissingStaffCapabilityError_base {
    static readonly code = "E_VAL_MISSING_STAFF_CAPABILITY";
    static readonly severity: ErrorSeverity;
}
declare const PhoneMismatchError_base: Schema.Class<PhoneMismatchError, Schema.TaggedStruct<"PhoneMismatch", {}>, import("effect/Cause").YieldableError>;
/**
 * The customer's handle (phoneLast4) did not match the ticket's stored
 * value. Defends against ticket-id enumeration: an attacker who guesses
 * a valid id still cannot mutate the ticket without the matching weak
 * factor.
 */
export declare class PhoneMismatchError extends PhoneMismatchError_base {
    static readonly code = "E_DOM_PHONE_MISMATCH";
    static readonly severity: ErrorSeverity;
}
declare const TicketNotFoundError_base: Schema.Class<TicketNotFoundError, Schema.TaggedStruct<"TicketNotFound", {}>, import("effect/Cause").YieldableError>;
/**
 * Domain-level "the ticket the customer asked about does not exist".
 * Distinct from {@link AggregateNotFoundError} which is the storage
 * port's hard miss. The use case maps the latter to the former when
 * the missed lookup is part of an authenticated customer flow.
 */
export declare class TicketNotFoundError extends TicketNotFoundError_base {
    static readonly code = "E_DOM_TICKET_NOT_FOUND";
    static readonly severity: ErrorSeverity;
}
declare const QueueEmptyError_base: Schema.Class<QueueEmptyError, Schema.TaggedStruct<"QueueEmpty", {}>, import("effect/Cause").YieldableError>;
/**
 * The "next ticket" command was issued but no `Waiting` ticket exists
 * to call. The staff dashboard prevents this from being clickable;
 * the error covers the race window where two staff actions hit at
 * once and the projection updates between read and write.
 */
export declare class QueueEmptyError extends QueueEmptyError_base {
    static readonly code = "E_DOM_QUEUE_EMPTY";
    static readonly severity: ErrorSeverity;
}
declare const AlreadyCancelledError_base: Schema.Class<AlreadyCancelledError, Schema.TaggedStruct<"AlreadyCancelled", {}>, import("effect/Cause").YieldableError>;
/**
 * The ticket has already reached the `Cancelled` terminal state and
 * does not accept further commands.
 */
export declare class AlreadyCancelledError extends AlreadyCancelledError_base {
    static readonly code = "E_DOM_ALREADY_CANCELLED";
    static readonly severity: ErrorSeverity;
}
declare const AlreadyCompletedError_base: Schema.Class<AlreadyCompletedError, Schema.TaggedStruct<"AlreadyCompleted", {}>, import("effect/Cause").YieldableError>;
/**
 * The ticket has already reached the `Served` terminal state and does
 * not accept further commands.
 */
export declare class AlreadyCompletedError extends AlreadyCompletedError_base {
    static readonly code = "E_DOM_ALREADY_COMPLETED";
    static readonly severity: ErrorSeverity;
}
declare const AlreadyNoShowError_base: Schema.Class<AlreadyNoShowError, Schema.TaggedStruct<"AlreadyNoShow", {}>, import("effect/Cause").YieldableError>;
/**
 * The ticket has already reached the `NoShow` terminal state and does
 * not accept further commands.
 */
export declare class AlreadyNoShowError extends AlreadyNoShowError_base {
    static readonly code = "E_DOM_ALREADY_NO_SHOW";
    static readonly severity: ErrorSeverity;
}
declare const InvalidStateTransitionError_base: Schema.Class<InvalidStateTransitionError, Schema.TaggedStruct<"InvalidStateTransition", {
    readonly from: Schema.String;
    readonly command: Schema.String;
}>, import("effect/Cause").YieldableError>;
/**
 * A command tried to apply a transition that the current state does not
 * accept (e.g. `MarkServed` while `Waiting`). Carries the offending
 * state and command names so log readers can read the failed edge off
 * the `(state, command) → next` lattice without reconstructing context.
 */
export declare class InvalidStateTransitionError extends InvalidStateTransitionError_base {
    static readonly code = "E_DOM_INVALID_TRANSITION";
    static readonly severity: ErrorSeverity;
}
declare const InsufficientCapabilityError_base: Schema.Class<InsufficientCapabilityError, Schema.TaggedStruct<"InsufficientCapability", {
    readonly required: Schema.String;
    readonly capability: Schema.String;
}>, import("effect/Cause").YieldableError>;
/**
 * The bearer's capability does not satisfy the command's requirements
 * — typically a `StaffCapability` whose `scopes` do not include the
 * scope the command needs. The `_tag` enum at the schema level filters
 * out the obvious cases (a Customer cannot issue staff-only commands);
 * this error covers the residual scope-membership check inside `apply`.
 */
export declare class InsufficientCapabilityError extends InsufficientCapabilityError_base {
    static readonly code = "E_DOM_INSUFFICIENT_CAPABILITY";
    static readonly severity: ErrorSeverity;
}
declare const LaneMismatchError_base: Schema.Class<LaneMismatchError, Schema.TaggedStruct<"LaneMismatch", {
    readonly ticketLane: Schema.String;
    readonly targetLane: Schema.String;
}>, import("effect/Cause").YieldableError>;
/**
 * A `RescheduleTicket` command targets a ticket whose lane is not
 * `reservation`. Per ADR-0070 reschedule applies only to
 * reservation-lane tickets — walk-in / priority tickets carry no
 * `appointmentAt` and the boundary check rejects them.
 */
export declare class LaneMismatchError extends LaneMismatchError_base {
    static readonly code = "E_DOM_LANE_MISMATCH";
    static readonly severity: ErrorSeverity;
}
declare const SlotFullError_base: Schema.Class<SlotFullError, Schema.TaggedStruct<"SlotFull", {
    readonly date: Schema.String;
    readonly bucketId: Schema.Number;
    readonly granularity: Schema.Number;
    readonly capacity: Schema.Number;
}>, import("effect/Cause").YieldableError>;
/**
 * A booking attempt landed on a slot whose capacity is already
 * fully consumed by Waiting / Called tickets. ADR-0066
 * makes the slot capacity guard a single-writer DO check, so the
 * error covers the genuine race between concurrent issuers (the
 * second arrival wins the round-trip but loses the bucket).
 */
export declare class SlotFullError extends SlotFullError_base {
    static readonly code = "E_DOM_SLOT_FULL";
    static readonly severity: ErrorSeverity;
}
declare const SlotInPastError_base: Schema.Class<SlotInPastError, Schema.TaggedStruct<"SlotInPast", {
    readonly appointmentAt: Schema.String;
}>, import("effect/Cause").YieldableError>;
/**
 * A booking attempt named a slot whose `appointmentAt` is before
 * `now`. ADR-0066 requires reservations to be in the future
 * (otherwise the next-callable selector would fire immediately
 * and the customer's expectation of a slot is violated).
 */
export declare class SlotInPastError extends SlotInPastError_base {
    static readonly code = "E_DOM_SLOT_IN_PAST";
    static readonly severity: ErrorSeverity;
}
declare const AppointmentRequiredForReservationLaneError_base: Schema.Class<AppointmentRequiredForReservationLaneError, Schema.TaggedStruct<"AppointmentRequiredForReservationLane", {}>, import("effect/Cause").YieldableError>;
/**
 * An issue command landed in the reservation lane without an
 * `appointmentAt`. ADR-0066's invariant
 * (`lane === "reservation" ⇔ appointmentAt !== null`) is enforced
 * by the use-case rather than by `Schema` so this error covers
 * the boundary-bypass surface (e.g. internal reissue paths).
 */
export declare class AppointmentRequiredForReservationLaneError extends AppointmentRequiredForReservationLaneError_base {
    static readonly code = "E_DOM_APPOINTMENT_REQUIRED";
    static readonly severity: ErrorSeverity;
}
declare const CheckInTooEarlyError_base: Schema.Class<CheckInTooEarlyError, Schema.TaggedStruct<"CheckInTooEarly", {
    readonly appointmentAt: Schema.String;
    readonly now: Schema.String;
}>, import("effect/Cause").YieldableError>;
/**
 * A check-in command arrived before the customer's slot window
 * opened. ADR-0068 sets the threshold at `appointmentAt - 10min`;
 * the error carries both instants so the client can render
 * "あと N 分で受付開始" without an extra round-trip.
 */
export declare class CheckInTooEarlyError extends CheckInTooEarlyError_base {
    static readonly code = "E_DOM_CHECK_IN_TOO_EARLY";
    static readonly severity: ErrorSeverity;
}
declare const AggregateNotFoundError_base: Schema.Class<AggregateNotFoundError, Schema.TaggedStruct<"AggregateNotFound", {}>, import("effect/Cause").YieldableError>;
/**
 * An aggregate id has no recorded events and no snapshot. Distinct from
 * domain-level "the ticket the user asked about does not exist" —
 * `AggregateNotFoundError` is raised by the `EventSourcedRepository.load`
 * port when the underlying storage has no entry for the requested id
 * (e.g. invalid id, purged aggregate).
 */
export declare class AggregateNotFoundError extends AggregateNotFoundError_base {
    static readonly code = "E_INF_AGG_NOT_FOUND";
    static readonly severity: ErrorSeverity;
}
declare const ConcurrencyError_base: Schema.Class<ConcurrencyError, Schema.TaggedStruct<"Concurrency", {
    readonly expected: Schema.Number;
    readonly actual: Schema.Number;
}>, import("effect/Cause").YieldableError>;
/**
 * Optimistic-concurrency check failed at `EventSourcedRepository.save`:
 * caller's `expected` revision does not match the storage's current
 * revision (another writer slipped in). Caller should re-read via
 * `load` and retry, or surface a 409 to the user.
 */
export declare class ConcurrencyError extends ConcurrencyError_base {
    static readonly code = "E_INF_CONCURRENCY";
    static readonly severity: ErrorSeverity;
}
declare const StorageError_base: Schema.Class<StorageError, Schema.TaggedStruct<"Storage", {
    readonly reason: Schema.String;
    readonly cause: Schema.optional<Schema.Unknown>;
}>, import("effect/Cause").YieldableError>;
/**
 * Generic storage failure — disk I/O error, schema drift, txn aborted,
 * `D1Database` rejected the batch, etc. `reason` is an operator-facing
 * string (never PII). `cause` is a first-class field carrying the
 * underlying defect or rejected error so log sinks can unfold it; it
 * is the *only* error class with a cause field, because production code
 * only ever attaches a cause at storage / RPC boundary sites.
 */
export declare class StorageError extends StorageError_base {
    static readonly code = "E_INF_STORAGE";
    static readonly severity: ErrorSeverity;
}
declare const RateLimitedError_base: Schema.Class<RateLimitedError, Schema.TaggedStruct<"RateLimited", {
    readonly namespace: Schema.String;
}>, import("effect/Cause").YieldableError>;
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
export declare class RateLimitedError extends RateLimitedError_base {
    static readonly code = "E_INF_RATE_LIMITED";
    static readonly severity: ErrorSeverity;
}
export type ValidationError = InvalidPhoneLast4Error | InvalidNameKanaError | InvalidFreeTextError | InvalidBusinessTimeZoneError | InvalidEntityIdError | MissingStaffCapabilityError;
export type DomainRuleError = PhoneMismatchError | TicketNotFoundError | QueueEmptyError | AlreadyCancelledError | AlreadyCompletedError | AlreadyNoShowError | InvalidStateTransitionError | InsufficientCapabilityError | LaneMismatchError | SlotFullError | SlotInPastError | AppointmentRequiredForReservationLaneError | CheckInTooEarlyError;
export type InfrastructureError = AggregateNotFoundError | ConcurrencyError | StorageError | RateLimitedError;
/**
 * Top-level union of every tagged error the core emits across its three
 * stratifications (boundary parse, domain rule, port-side infra).
 * Consumers pattern-match on `_tag` or narrow with `instanceof`. The
 * helpers `codeOf` / `severityOf` / `toLogPayload` accept the union
 * without branching — metadata is read from the constructor.
 */
export type DomainError = ValidationError | DomainRuleError | InfrastructureError;
export declare const codeOf: (e: DomainError) => string;
export declare const severityOf: (e: DomainError) => ErrorSeverity;
/**
 * Map an error to a structured payload safe for log sinks. The output
 * is a plain object (no `Error.prototype` fields) carrying:
 *   - `_tag`, `code`, `severity`
 *   - the error's own scalar/structured payload (the constructor args,
 *     enumerated via the Schema `fields` on the class)
 *   - `traceId` (passed in by the log layer from the active OTel span
 *     via `getCurrentTraceId` — domain errors no longer carry it
 *     themselves)
 *   - `cause` only when the error class has one as a payload field
 *     (currently `StorageError`); the unwrapping is delegated to
 *     {@link extractCausePreview}.
 *
 * Customer PII (`nameKana`, `phoneLast4`, `freeText`) is forbidden in
 * any error's payload by construction (errors only carry IDs, codes,
 * and operator-facing reason strings) and the `pii-guard` CI step
 * rejects the patterns at source level. See ADR-0009.
 */
export type LogPayload = {
    readonly _tag: string;
    readonly code: string;
    readonly severity: ErrorSeverity;
    readonly traceId?: TraceId;
    readonly cause?: {
        readonly name: string;
        readonly message: string;
    };
    readonly data: Readonly<Record<string, unknown>>;
};
export type ToLogPayloadOptions = {
    readonly traceId?: TraceId;
};
export declare const toLogPayload: (e: DomainError, options?: ToLogPayloadOptions) => LogPayload;
/**
 * Every concrete error class carries the {@link ErrorClass}
 * class-side contract (`code`, `severity`, `fields`) AND extends
 * `Schema.TaggedErrorClass` so the class itself is a `Schema.Top`.
 * The tuple keeps both views: the Schema.Union codec below reads
 * the structural side, `codeOf` / `severityOf` read the metadata
 * side via {@link metadataOf}.
 */
export declare const errorClassRegistry: readonly [typeof InvalidPhoneLast4Error, typeof InvalidNameKanaError, typeof InvalidFreeTextError, typeof InvalidBusinessTimeZoneError, typeof InvalidEntityIdError, typeof MissingStaffCapabilityError, typeof PhoneMismatchError, typeof TicketNotFoundError, typeof QueueEmptyError, typeof AlreadyCancelledError, typeof AlreadyCompletedError, typeof AlreadyNoShowError, typeof InvalidStateTransitionError, typeof InsufficientCapabilityError, typeof LaneMismatchError, typeof SlotFullError, typeof SlotInPastError, typeof AppointmentRequiredForReservationLaneError, typeof CheckInTooEarlyError, typeof AggregateNotFoundError, typeof ConcurrencyError, typeof StorageError, typeof RateLimitedError];
export declare const DomainErrorSchema: Schema.Codec<DomainError>;
export {};
//# sourceMappingURL=Errors.d.ts.map