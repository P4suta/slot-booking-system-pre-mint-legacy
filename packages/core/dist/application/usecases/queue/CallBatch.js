import { Effect } from "effect";
import { applyCall, guardActive, invalidTransition } from "../../../domain/queue/transitions.js";
import { Clock } from "../../ports/Clock.js";
import { TicketRepository, } from "../../ports/EventSourcedRepository.js";
import { IdGenerator } from "../../ports/IdGenerator.js";
import { Logger } from "../../ports/Logger.js";
import { loadOrTicketNotFound } from "../_authenticate.js";
import { infoPayload } from "../_log.js";
const buildMember = (id, at, actor, batchId) => Effect.gen(function* () {
    const idgen = yield* IdGenerator;
    const loaded = yield* loadOrTicketNotFound(id);
    const terminal = guardActive(loaded.state);
    if (terminal !== null)
        return yield* Effect.fail(terminal);
    if (loaded.state.state !== "Waiting") {
        return yield* Effect.fail(invalidTransition(loaded.state.state, "CallBatch"));
    }
    const waiting = loaded.state;
    const eventId = yield* idgen.newTicketEventId;
    const { ticket, event } = applyCall(waiting, { at, eventId, calledBy: actor, batchId });
    const update = {
        id: waiting.id,
        expected: loaded.revision,
        events: [event],
        next: ticket,
    };
    return { update, ticket };
});
export const CallBatch = (ticketIds, actor = "staff") => Effect.gen(function* () {
    const idgen = yield* IdGenerator;
    const clock = yield* Clock;
    const repo = yield* TicketRepository;
    const logger = yield* Logger;
    const batchId = yield* idgen.newBatchId;
    const at = yield* clock.nowInstant;
    const [firstId, ...restIds] = ticketIds;
    const head = yield* buildMember(firstId, at, actor, batchId);
    const tail = [];
    for (const id of restIds) {
        const member = yield* buildMember(id, at, actor, batchId);
        tail.push(member);
    }
    const updates = [
        head.update,
        ...tail.map((m) => m.update),
    ];
    const calledTickets = [head.ticket, ...tail.map((m) => m.ticket)];
    yield* repo.saveBatch(updates);
    yield* logger.info(infoPayload("CallBatch", "I_USECASE_CALL_BATCH", {
        batchId,
        ticketIds: ticketIds.slice(),
        count: ticketIds.length,
        actor,
    }));
    return calledTickets;
});
//# sourceMappingURL=CallBatch.js.map