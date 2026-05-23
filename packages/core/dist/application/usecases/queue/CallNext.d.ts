import { Effect } from "effect";
import { type ConcurrencyError, type DomainError, type StorageError } from "../../../domain/errors/Errors.js";
import type { Lane } from "../../../domain/queue/Lane.js";
import type { Actor, Ticket } from "../../../domain/queue/Ticket.js";
import { Clock } from "../../ports/Clock.js";
import { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
/**
 * CallNext — pick the head of the named lane (or the first non-empty
 * lane along the preferred-lane chain when `lane` is omitted) and
 * transition it to Called. The use case re-derives the head from a
 * fresh projection over `repo.listAll()` (the in-memory adapter walks
 * the map; the DurableObject adapter issues an indexed scan).
 *
 * Returns the called ticket so the staff dashboard can render the
 * callout immediately. `actor` defaults to `staff`; the no-show
 * sweep alarm passes `system`.
 */
export declare const CallNext: (lane?: Lane, actor?: Actor) => Effect.Effect<Ticket, DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=CallNext.d.ts.map