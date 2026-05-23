import type { Effect } from "effect";
import type { ConcurrencyError, DomainError, StorageError } from "../../../domain/errors/Errors.js";
import type { Actor, Ticket } from "../../../domain/queue/Ticket.js";
import type { TicketId } from "../../../domain/types/EntityId.js";
import type { Clock } from "../../ports/Clock.js";
import type { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
/**
 * MarkNoShow — Called | PendingNoShow → NoShow. Per ADR-0074 the
 * staff "来なかった" path goes through PendingNoShow first; this use
 * case is reached either by the DO alarm sweep when a
 * PendingNoShow's TTL elapses or by a system / admin override. The
 * actor field records who.
 */
export declare const MarkNoShow: (ticketId: TicketId, actor?: Actor) => Effect.Effect<Ticket, DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=MarkNoShow.d.ts.map