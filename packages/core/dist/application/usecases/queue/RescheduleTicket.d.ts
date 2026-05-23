import { Temporal } from "@js-temporal/polyfill";
import { Effect } from "effect";
import { type ConcurrencyError, type DomainError } from "../../../domain/errors/Errors.js";
import { type SlotGranularity } from "../../../domain/queue/Slot.js";
import type { Actor, Ticket } from "../../../domain/queue/Ticket.js";
import type { TicketId } from "../../../domain/types/EntityId.js";
import type { BusinessTimeZone } from "../../../domain/value-objects/BusinessTimeZone.js";
import type { CustomerHandle } from "../../../domain/value-objects/CustomerHandle.js";
import { Clock } from "../../ports/Clock.js";
import { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
export type RescheduleTicketInput = {
    readonly ticketId: TicketId;
    readonly newAppointmentAt: Temporal.Instant;
    readonly granularity: SlotGranularity;
    readonly tz: BusinessTimeZone;
    readonly capacity: number;
    readonly actor: Actor;
    readonly handle?: CustomerHandle;
};
/**
 * RescheduleTicket — atomic `appointmentAt` swap (ADR-0070).
 *
 * The customer or staff hits `POST /api/v1/tickets/:id/reschedule`
 * with a new `appointmentAt`; the use case moves the ticket onto
 * the new slot in a single transition without releasing the old
 * one in between. Same `ticketId`, `seq`, `displaySeq`, and
 * `handle` — only the booked instant moves.
 *
 * Pre-conditions:
 *
 *   - the ticket exists (TicketNotFound otherwise)
 *   - the ticket is in the **active set**
 *     `{Waiting, Called, PendingNoShow}` (terminal →
 *     AlreadyCancelled / etc. via guardActive)
 *   - the ticket is in the **reservation** lane (LaneMismatch
 *     otherwise; walk-in / priority tickets carry `appointmentAt
 *     === null` by lane invariant)
 *   - `newAppointmentAt >= now` (SlotInPast otherwise)
 *   - the new slot's occupancy *excluding this ticket* is below
 *     capacity (SlotFull otherwise). The "excluding self" carve-out
 *     means a reschedule onto the same slot is always allowed and
 *     no-ops.
 *
 * Customer path (handle supplied) verifies the handle through
 * `authenticateCustomer`; staff path skips it. Same-slot reschedule
 * (= `newAppointmentAt === current`) returns the loaded ticket
 * unchanged without emitting an event.
 */
export declare const RescheduleTicket: (input: RescheduleTicketInput) => Effect.Effect<Ticket, DomainError | ConcurrencyError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=RescheduleTicket.d.ts.map