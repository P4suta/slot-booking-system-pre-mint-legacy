import { Effect } from "effect";
import { applyCancel, guardActive, invalidTransition } from "../../../domain/queue/transitions.js";
import { authenticateCustomer, loadOrTicketNotFound } from "../_authenticate.js";
import { applyAndPersist } from "../_withUseCaseEnv.js";
/**
 * CancelTicket — Waiting | Called | PendingNoShow → Cancelled.
 * Both customer (with handle) and staff (no handle, capability
 * already verified upstream) call into this use case; the actor
 * field records who. PendingNoShow is the source for the customer
 * 「来ない」 response inside the grace window (ADR-0074); Waiting /
 * Called are the standard self-cancel / staff-cancel paths.
 *
 * Customer path performs handle verification through
 * `authenticateCustomer`; staff path skips it and just loads.
 */
export const CancelTicket = (ticketId, actor, reason, handle) => Effect.gen(function* () {
    const loaded = handle !== undefined
        ? yield* authenticateCustomer(ticketId, handle)
        : yield* loadOrTicketNotFound(ticketId);
    const terminal = guardActive(loaded.state);
    // `yield* Effect.fail(...)` short-circuits the generator; V8
    // still instruments a phantom "yield* returned a value" branch
    // here that no input can exercise. Suppress just that artefact.
    /* v8 ignore next */
    if (terminal !== null)
        return yield* Effect.fail(terminal);
    // `guardActive` short-circuits on the three terminal states
    // (Cancelled / Served / NoShow); the three remaining variants
    // (Waiting, Called, PendingNoShow) are all accepted by
    // `applyCancel`. TypeScript can't narrow the union from the
    // runtime `guardActive` check alone, so a defensive state-tag
    // re-check feeds the narrowing required by `applyCancel`'s
    // `Waiting | Called | PendingNoShow` input.
    /* v8 ignore next 7 */
    if (loaded.state.state !== "Waiting" &&
        loaded.state.state !== "Called" &&
        loaded.state.state !== "PendingNoShow") {
        return yield* Effect.fail(invalidTransition(loaded.state.state, "Cancel"));
    }
    const cancellable = loaded.state;
    return yield* applyAndPersist({
        loaded,
        apply: (at, eventId) => applyCancel(cancellable, at, eventId, actor, reason),
        log: {
            tag: "CancelTicket",
            code: "I_USECASE_CANCEL_TICKET",
            data: { ticketId, actor },
        },
    });
});
//# sourceMappingURL=CancelTicket.js.map