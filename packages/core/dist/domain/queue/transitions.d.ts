import type { Temporal } from "@js-temporal/polyfill";
import { type DomainError, InvalidStateTransitionError } from "../errors/Errors.js";
import type { BatchId, TicketEventId, TicketId } from "../types/EntityId.js";
import type { FreeText } from "../value-objects/FreeText.js";
import type { NameKana } from "../value-objects/NameKana.js";
import type { PhoneLast4 } from "../value-objects/PhoneLast4.js";
import type { Lane } from "./Lane.js";
import type { Actor, Called, PendingNoShow, Ticket, TicketState, Waiting } from "./Ticket.js";
import type { TicketEvent } from "./TicketEvent.js";
/**
 * Result of every state transition: the next ticket together with the
 * event that produced it. The aggregate and the event are minted in
 * lockstep so a downstream `save` (event-sourced repository) writes
 * both atomically — the projection in the read model never lags the
 * append-only log by more than one transaction.
 *
 * The right-side helpers (`applyIssue`, `applyCall`, …) return
 * this directly rather than `Result.Result<ApplyResult, DomainError>`:
 * the source-state argument is type-narrowed at the boundary
 * (`applyMarkServed(t: Called, …)`), so a failure path has no inputs
 * that could trigger it. The use cases are responsible for the
 * pre-condition check (`guardActive` + state-equality), and the
 * helpers commit to a total transformation once those have passed.
 */
export type ApplyResult = {
    readonly ticket: Ticket;
    readonly event: TicketEvent;
};
export type IssueArgs = {
    readonly id: TicketId;
    readonly seq: number;
    readonly lane: Lane;
    readonly displaySeq: number;
    readonly nameKana: NameKana;
    readonly phoneLast4: PhoneLast4;
    readonly freeText: FreeText | null;
    readonly appointmentAt: Temporal.Instant | null;
    readonly at: Temporal.Instant;
    readonly eventId: TicketEventId;
};
export declare const applyIssue: (args: IssueArgs) => ApplyResult;
export type CallArgs = {
    readonly at: Temporal.Instant;
    readonly eventId: TicketEventId;
    readonly calledBy?: Actor;
    readonly batchId?: BatchId;
};
export declare const applyCall: (t: Waiting, args: CallArgs) => ApplyResult;
export declare const applyMarkServed: (t: Called, at: Temporal.Instant, eventId: TicketEventId, servedBy?: Actor) => ApplyResult;
export declare const applyMarkNoShow: (t: Called | PendingNoShow, at: Temporal.Instant, eventId: TicketEventId, markedBy?: Actor) => ApplyResult;
export declare const applyMarkPendingNoShow: (t: Called, at: Temporal.Instant, eventId: TicketEventId, markedBy?: Actor) => ApplyResult;
export declare const applyRecall: (t: Called | PendingNoShow, at: Temporal.Instant, eventId: TicketEventId, recalledBy?: Actor) => ApplyResult;
export declare const applyCancel: (t: Waiting | Called | PendingNoShow, at: Temporal.Instant, eventId: TicketEventId, cancelledBy: Actor, reason: string) => ApplyResult;
export declare const applyCheckIn: (t: Waiting, at: Temporal.Instant, eventId: TicketEventId, checkedInBy?: Actor) => ApplyResult;
/**
 * Refinement intersection (ADR-0080 part 2) — the set of ticket
 * states that can be rescheduled, narrowed to those carrying a
 * non-null `appointmentAt`. Lifts the precondition out of a runtime
 * throw and into the type signature of `applyReschedule`. The lane
 * invariant (`appointmentAt !== null` ⇔ `lane === "reservation"`)
 * combined with the active-set restriction means a caller that
 * reaches this type has already validated both at the boundary.
 */
export type Reschedulable = (Waiting | Called | PendingNoShow) & {
    readonly appointmentAt: Temporal.Instant;
};
export declare const applyReschedule: (t: Reschedulable, newAppointmentAt: Temporal.Instant, at: Temporal.Instant, eventId: TicketEventId, rescheduledBy?: Actor) => ApplyResult;
export type TicketCommand = "Reschedule" | "CallNext" | "CallSpecific" | "CallBatch" | "MarkServed" | "MarkNoShow" | "MarkPendingNoShow" | "Cancel" | "Recall" | "CheckIn";
/**
 * Guard the state machine against a command issued against a terminal
 * ticket. Returns the matching `Already*Error` when the state has no
 * outgoing transition; returns `null` when the ticket is still active
 * (Waiting / Called).
 */
export declare const guardActive: (t: Ticket) => DomainError | null;
/**
 * Surface a state-machine rejection as `InvalidStateTransitionError`.
 * Used when a command's allowed source states do not include the
 * actual state — e.g. `MarkServed` against a `Waiting` ticket.
 */
export declare const invalidTransition: (from: TicketState, command: TicketCommand) => InvalidStateTransitionError;
//# sourceMappingURL=transitions.d.ts.map