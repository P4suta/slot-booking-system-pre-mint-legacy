import { applyMarkPendingNoShow } from "../../../domain/queue/transitions.js";
import { runCommand } from "../_withUseCaseEnv.js";
/**
 * MarkPendingNoShow — Called → PendingNoShow (ADR-0074). The staff-
 * facing 「来なかった」 button: the ticket enters a grace window
 * during which the customer can choose 「遅れる」 (Recall for
 * walk-in/priority, Reschedule for reservation) or 「来ない」
 * (Cancel). The DO alarm sweeps any PendingNoShow whose `markedAt +
 * GRACE_TTL_MIN` has elapsed into terminal NoShow.
 */
export const MarkPendingNoShow = (ticketId, actor = "staff") => runCommand({
    ticketId,
    command: "MarkPendingNoShow",
    from: "Called",
    apply: (source, at, eventId) => applyMarkPendingNoShow(source, at, eventId, actor),
    code: "I_USECASE_MARK_PENDING_NO_SHOW",
    data: { ticketId, actor },
});
//# sourceMappingURL=MarkPendingNoShow.js.map