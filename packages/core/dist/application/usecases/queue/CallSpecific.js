import { Effect } from "effect";
import { applyCall, guardActive, invalidTransition } from "../../../domain/queue/transitions.js";
import { loadOrTicketNotFound } from "../_authenticate.js";
import { applyAndPersist } from "../_withUseCaseEnv.js";
/**
 * CallSpecific — call a specific Waiting ticket regardless of lane
 * head / FIFO position (ADR-0065). Sibling of {@link CallNext}; both
 * route through {@link applyCall}, but the entry point names the
 * intent in the audit log. Kept off the {@link runCommand} Kleisli
 * combinator only so the lane is logged alongside the ticket id;
 * everything else mirrors that template.
 */
export const CallSpecific = (ticketId, actor = "staff") => Effect.gen(function* () {
    const loaded = yield* loadOrTicketNotFound(ticketId);
    const terminal = guardActive(loaded.state);
    if (terminal !== null)
        return yield* Effect.fail(terminal);
    if (loaded.state.state !== "Waiting") {
        return yield* Effect.fail(invalidTransition(loaded.state.state, "CallSpecific"));
    }
    const waiting = loaded.state;
    return yield* applyAndPersist({
        loaded,
        apply: (at, eventId) => applyCall(waiting, { at, eventId, calledBy: actor }),
        log: {
            tag: "CallSpecific",
            code: "I_USECASE_CALL_SPECIFIC",
            data: { ticketId, lane: waiting.lane },
        },
    });
});
//# sourceMappingURL=CallSpecific.js.map