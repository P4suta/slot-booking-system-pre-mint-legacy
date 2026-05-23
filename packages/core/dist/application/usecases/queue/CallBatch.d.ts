import { Effect } from "effect";
import type { ConcurrencyError, DomainError, StorageError } from "../../../domain/errors/Errors.js";
import type { Actor, Ticket } from "../../../domain/queue/Ticket.js";
import type { TicketId } from "../../../domain/types/EntityId.js";
import { Clock } from "../../ports/Clock.js";
import { type NonEmptyReadonlyArray, TicketRepository } from "../../ports/EventSourcedRepository.js";
import { IdGenerator } from "../../ports/IdGenerator.js";
import { Logger } from "../../ports/Logger.js";
export declare const CallBatch: (ticketIds: NonEmptyReadonlyArray<TicketId>, actor?: Actor) => Effect.Effect<readonly Ticket[], DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=CallBatch.d.ts.map