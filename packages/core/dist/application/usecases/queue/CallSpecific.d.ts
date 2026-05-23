import { Effect } from "effect";
import type { ConcurrencyError, DomainError, StorageError } from "../../../domain/errors/Errors.js";
import type { Actor, Ticket } from "../../../domain/queue/Ticket.js";
import type { TicketId } from "../../../domain/types/EntityId.js";
import type { Clock } from "../../ports/Clock.js";
import type { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
/**
 * CallSpecific — call a specific Waiting ticket regardless of lane
 * head / FIFO position (ADR-0065). Sibling of {@link CallNext}; both
 * route through {@link applyCall}, but the entry point names the
 * intent in the audit log. Kept off the {@link runCommand} Kleisli
 * combinator only so the lane is logged alongside the ticket id;
 * everything else mirrors that template.
 */
export declare const CallSpecific: (ticketId: TicketId, actor?: Actor) => Effect.Effect<Ticket, DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=CallSpecific.d.ts.map