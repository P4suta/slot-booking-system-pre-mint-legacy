import { applyMarkNoShow } from "../../../domain/queue/transitions.js";
import { runCommand } from "../_withUseCaseEnv.js";
/**
 * MarkNoShow — Called | PendingNoShow → NoShow. Per ADR-0074 the
 * staff "来なかった" path goes through PendingNoShow first; this use
 * case is reached either by the DO alarm sweep when a
 * PendingNoShow's TTL elapses or by a system / admin override. The
 * actor field records who.
 */
export const MarkNoShow = (ticketId, actor = "staff") => runCommand({
    ticketId,
    command: "MarkNoShow",
    from: ["Called", "PendingNoShow"],
    apply: (source, at, eventId) => applyMarkNoShow(source, at, eventId, actor),
    code: "I_USECASE_MARK_NO_SHOW",
    data: { ticketId, actor },
});
//# sourceMappingURL=MarkNoShow.js.map