import { applyMarkServed } from "../../../domain/queue/transitions.js";
import { runCommand } from "../_withUseCaseEnv.js";
/**
 * MarkServed — `Called → Served`. ADR-0073 dropped the explicit
 * Serving variant; the source state narrows to Called only and the
 * projection-time "対応中" hint is a Kanban-side derivation. Staff-
 * only command; the upstream resolver already enforces the
 * `operate_queue` scope. Refactored onto the {@link runCommand}
 * Kleisli combinator (ADR-0080) so the boilerplate around load +
 * guard + invalidTransition narrow lives in one place.
 */
export const MarkServed = (ticketId) => runCommand({
    ticketId,
    command: "MarkServed",
    from: "Called",
    apply: (source, at, eventId) => applyMarkServed(source, at, eventId),
    code: "I_USECASE_MARK_SERVED",
    data: { ticketId },
});
//# sourceMappingURL=MarkServed.js.map