import { Effect } from "effect";
import { type ConcurrencyError, type DomainError, type StorageError } from "../../../domain/errors/Errors.js";
import type { TicketId } from "../../../domain/types/EntityId.js";
import { Clock } from "../../ports/Clock.js";
import { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
/**
 * CheckIn — ADR-0068 customer-side arrival audit.
 *
 * The customer's `/ticket` page surfaces a 「到着しました」 button once
 * `now ≥ appointmentAt - 10min`; tapping it fires this use case. The
 * transition is `Waiting → Waiting` with a `CheckedIn` event; the
 * aggregate gains `checkedInAt = now`.
 *
 * Pre-conditions:
 *   - the ticket exists (TicketNotFound otherwise)
 *   - the ticket is Waiting (InvalidStateTransition otherwise)
 *   - the ticket is in the reservation lane (AppointmentRequiredFor…
 *     because walk-ins are implicitly checked-in at issue time)
 *   - `now ≥ appointmentAt - 10min` (CheckInTooEarly otherwise; the
 *     UI hides the button before the window opens, this guard
 *     covers the API-direct call surface)
 */
export declare const CheckIn: (ticketId: TicketId) => Effect.Effect<undefined, DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=CheckIn.d.ts.map