import { Effect } from "effect";
import { type DomainError, type StorageError } from "../../domain/errors/Errors.js";
import type { Ticket } from "../../domain/queue/Ticket.js";
import type { TicketId } from "../../domain/types/EntityId.js";
import { type CustomerHandle } from "../../domain/value-objects/CustomerHandle.js";
import { type LoadedAggregate, TicketRepository } from "../ports/EventSourcedRepository.js";
/**
 * Self-service authentication for customer mutations. The customer
 * presents `(ticketId, nameKana, phoneLast4)`; the helper:
 *
 *   1. Loads the ticket aggregate from the repository.
 *   2. Maps `AggregateNotFoundError` (storage miss) to the
 *      domain-level `TicketNotFoundError` so the customer-facing
 *      surface speaks one vocabulary.
 *   3. Verifies `(nameKana, phoneLast4)` against the stored fields;
 *      mismatch fails with `PhoneMismatchError`. The mismatch covers
 *      *either* component to defend against ticket-id enumeration
 *      that already knows one factor.
 *
 * Returns the {@link LoadedAggregate} so the caller can pass
 * `revision` into the next `save` and assert no concurrent writer
 * slipped in.
 */
export declare const authenticateCustomer: (ticketId: TicketId, handle: CustomerHandle) => Effect.Effect<LoadedAggregate<Ticket>, DomainError | StorageError, TicketRepository>;
/**
 * Surface a non-found ticket as `TicketNotFoundError` for staff
 * commands too. The staff dashboard already passes the id through;
 * this helper just retags the storage miss for consistent error
 * narration.
 */
export declare const loadOrTicketNotFound: (ticketId: TicketId) => Effect.Effect<LoadedAggregate<Ticket>, DomainError | StorageError, TicketRepository>;
//# sourceMappingURL=_authenticate.d.ts.map