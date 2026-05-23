import { AlreadyCancelledError, AlreadyCompletedError, AlreadyNoShowError, InvalidStateTransitionError, } from "../errors/Errors.js";
const common = (t) => ({
    id: t.id,
    seq: t.seq,
    lane: t.lane,
    displaySeq: t.displaySeq,
    nameKana: t.nameKana,
    phoneLast4: t.phoneLast4,
    freeText: t.freeText,
    issuedAt: t.issuedAt,
    appointmentAt: t.appointmentAt,
    checkedInAt: t.checkedInAt,
});
const baseEvent = (id, ticketId, at) => ({
    id,
    ticketId,
    version: 1,
    occurredAt: at,
    recordedAt: at,
});
export const applyIssue = (args) => {
    const ticket = {
        id: args.id,
        seq: args.seq,
        lane: args.lane,
        displaySeq: args.displaySeq,
        nameKana: args.nameKana,
        phoneLast4: args.phoneLast4,
        freeText: args.freeText,
        issuedAt: args.at,
        appointmentAt: args.appointmentAt,
        checkedInAt: null,
        state: "Waiting",
    };
    const event = {
        ...baseEvent(args.eventId, args.id, args.at),
        type: "Issued",
        seq: args.seq,
        lane: args.lane,
        displaySeq: args.displaySeq,
        nameKana: args.nameKana,
        phoneLast4: args.phoneLast4,
        freeText: args.freeText,
        appointmentAt: args.appointmentAt,
    };
    return { ticket, event };
};
export const applyCall = (t, args) => {
    const calledBy = args.calledBy ?? "staff";
    const ticket = {
        ...common(t),
        state: "Called",
        calledAt: args.at,
        calledBy,
    };
    const event = {
        ...baseEvent(args.eventId, t.id, args.at),
        type: "Called",
        calledBy,
        ...(args.batchId !== undefined ? { batchId: args.batchId } : {}),
    };
    return { ticket, event };
};
/* -------------------------------------------------------------------------- */
/* MarkServed — Called → Served. ADR-0073 dropped the explicit Serving        */
/* state, so the source narrows to Called only; the projection-time           */
/* "対応中" classification (= called for >= SERVING_THRESHOLD_MS) is a UI     */
/* hint, not a domain state.                                                   */
/* -------------------------------------------------------------------------- */
export const applyMarkServed = (t, at, eventId, servedBy = "staff") => {
    const ticket = {
        ...common(t),
        state: "Served",
        calledAt: t.calledAt,
        calledBy: t.calledBy,
        servedAt: at,
        servedBy,
    };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "Served",
        servedBy,
    };
    return { ticket, event };
};
/* -------------------------------------------------------------------------- */
/* MarkNoShow — Called → NoShow. The alarm-driven NoShow sweep targets        */
/* tickets that have been Called past NO_SHOW_TIMEOUT_SECONDS without staff   */
/* intervention; the staff-side flow goes through PendingNoShow first         */
/* (ADR-0074) so this transition is the system / TTL path.                    */
/* -------------------------------------------------------------------------- */
export const applyMarkNoShow = (t, at, eventId, markedBy = "staff") => {
    const ticket = {
        ...common(t),
        state: "NoShow",
        calledAt: t.calledAt,
        calledBy: t.calledBy,
        markedAt: at,
        markedBy,
    };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "NoShowed",
        markedBy,
    };
    return { ticket, event };
};
/* -------------------------------------------------------------------------- */
/* MarkPendingNoShow — Called → PendingNoShow (ADR-0074). Staff hits          */
/* 「来なかった」; the ticket enters the grace window where push notifications */
/* are sent and the customer can choose 「遅れる」 / 「来ない」. The DO alarm  */
/* sweeps any PendingNoShow whose `markedAt + GRACE_TTL_MIN` has elapsed       */
/* into terminal NoShow.                                                       */
/* -------------------------------------------------------------------------- */
export const applyMarkPendingNoShow = (t, at, eventId, markedBy = "staff") => {
    const ticket = {
        ...common(t),
        state: "PendingNoShow",
        calledAt: t.calledAt,
        calledBy: t.calledBy,
        markedAt: at,
        markedBy,
    };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "PendingNoShowMarked",
        markedBy,
    };
    return { ticket, event };
};
/* -------------------------------------------------------------------------- */
/* Recall — Called → Waiting. Staff-issued reversal of an accidental          */
/* Call: the customer never actually arrived at the counter, so we drop       */
/* the Called-only fields (`calledAt`, `calledBy`) and restore the original   */
/* Waiting shape. The `seq` and `displaySeq` are preserved on purpose — the   */
/* ticket was at the head of its lane when it was called, and the lattice's   */
/* lowest-displaySeq invariant guarantees it will be the head again.          */
/* Audit-wise the call still happened —                                       */
/* the `Recalled` event sits in the log alongside the `Called` event it       */
/* withdraws.                                                                  */
/* -------------------------------------------------------------------------- */
export const applyRecall = (t, at, eventId, recalledBy = "staff") => {
    const ticket = {
        ...common(t),
        state: "Waiting",
    };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "Recalled",
        recalledBy,
    };
    return { ticket, event };
};
/* -------------------------------------------------------------------------- */
/* Cancel — Waiting | Called → Cancelled. Both customer-issued (self-service) */
/* and staff-issued cancellations land here; the actor records who.           */
/* ADR-0073 dropped the Serving variant, so the source narrows to the two    */
/* pre-terminal states the wire actually carries.                             */
/* -------------------------------------------------------------------------- */
export const applyCancel = (t, at, eventId, cancelledBy, reason) => {
    const ticket = {
        ...common(t),
        state: "Cancelled",
        cancelledAt: at,
        cancelledBy,
        reason,
    };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "Cancelled",
        cancelledBy,
        reason,
    };
    return { ticket, event };
};
/* -------------------------------------------------------------------------- */
/* CheckIn — Waiting → Waiting (ADR-0068). Customer hit the 「到着しました」    */
/* button on /ticket after `now ≥ appointmentAt - 10min`. The ticket stays   */
/* in Waiting (it is not yet at the counter); the CheckedIn event lands in   */
/* the audit log and `checkedInAt` is set on the ticket so the projection's */
/* arrival-vs-called analytics has the data it needs.                        */
/* -------------------------------------------------------------------------- */
export const applyCheckIn = (t, at, eventId, checkedInBy = "customer") => {
    const ticket = {
        ...common(t),
        state: "Waiting",
        checkedInAt: at,
    };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "CheckedIn",
        checkedInBy,
    };
    return { ticket, event };
};
export const applyReschedule = (t, newAppointmentAt, at, eventId, rescheduledBy = "customer") => {
    // Refinement type narrows `appointmentAt` to NonNullable at the
    // boundary (ADR-0080 part 2). The throw the prior implementation
    // used as a defensive net is structurally unreachable here — the
    // use case lifts the null-check into the type before delegating.
    const fromAppointmentAt = t.appointmentAt;
    // Preserve `state` exactly — Waiting stays Waiting, Called stays
    // Called. Only `appointmentAt` mutates. The spread preserves the
    // discriminant tag; the result type is the same variant as `t`.
    const ticket = { ...t, appointmentAt: newAppointmentAt };
    const event = {
        ...baseEvent(eventId, t.id, at),
        type: "Rescheduled",
        fromAppointmentAt,
        toAppointmentAt: newAppointmentAt,
        rescheduledBy,
    };
    return { ticket, event };
};
const terminalError = (state) => {
    if (state === "Cancelled")
        return new AlreadyCancelledError({});
    if (state === "Served")
        return new AlreadyCompletedError({});
    if (state === "NoShow")
        return new AlreadyNoShowError({});
    return null;
};
/**
 * Guard the state machine against a command issued against a terminal
 * ticket. Returns the matching `Already*Error` when the state has no
 * outgoing transition; returns `null` when the ticket is still active
 * (Waiting / Called).
 */
export const guardActive = (t) => terminalError(t.state);
/**
 * Surface a state-machine rejection as `InvalidStateTransitionError`.
 * Used when a command's allowed source states do not include the
 * actual state — e.g. `MarkServed` against a `Waiting` ticket.
 */
export const invalidTransition = (from, command) => new InvalidStateTransitionError({ from, command });
//# sourceMappingURL=transitions.js.map