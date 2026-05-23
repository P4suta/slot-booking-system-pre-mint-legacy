import { Effect } from "effect";
import type { ConcurrencyError, DomainError, StorageError } from "../../../domain/errors/Errors.js";
import type { Actor, Ticket } from "../../../domain/queue/Ticket.js";
import type { TicketId } from "../../../domain/types/EntityId.js";
import type { CustomerHandle } from "../../../domain/value-objects/CustomerHandle.js";
import type { Clock } from "../../ports/Clock.js";
import type { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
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
export declare const CancelTicket: (ticketId: TicketId, actor: Actor, reason: string, handle?: CustomerHandle) => Effect.Effect<Ticket, DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=CancelTicket.d.ts.map