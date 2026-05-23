import type { Temporal } from "@js-temporal/polyfill";
import { Effect } from "effect";
import type { ConcurrencyError, StorageError } from "../../../domain/errors/Errors.js";
import type { Lane } from "../../../domain/queue/Lane.js";
import type { Ticket } from "../../../domain/queue/Ticket.js";
import type { CustomerHandle } from "../../../domain/value-objects/CustomerHandle.js";
import type { FreeText } from "../../../domain/value-objects/FreeText.js";
import type { Clock } from "../../ports/Clock.js";
import { TicketRepository } from "../../ports/EventSourcedRepository.js";
import type { IdGenerator } from "../../ports/IdGenerator.js";
import type { Logger } from "../../ports/Logger.js";
export type IssueTicketInput = {
    readonly handle: CustomerHandle;
    readonly freeText: FreeText | null;
    readonly lane?: Lane;
    readonly appointmentAt?: Temporal.Instant | null;
};
/**
 * IssueTicket — the FIFO queue's only constructor. Mints a fresh
 * `TicketId`, draws the next monotonic `seq` from the repository,
 * computes the next per-lane `displaySeq` from the current
 * projection (ADR-0065), applies the `Issued` transition (Waiting),
 * and persists the aggregate + event in a single transaction
 * (`repo.issue`).
 *
 * The handle (`nameKana`, `phoneLast4`) is the customer's anonymous
 * credential (ADR-0054); no session, no cookie. The customer keeps
 * the returned `TicketId` to query position and cancel.
 *
 * `lane` defaults to `"walkIn"` when omitted — operators expose the
 * lane choice only on the staff-side issue flow; the customer-facing
 * `/issue` form leaves it blank (ADR-0062).
 *
 * `appointmentAt` defaults to `null` for walk-in / priority tickets;
 * the reservation flow (ADR-0066 / ADR-0068) sets it to the booked
 * slot start instant. The invariant
 * `lane === "reservation" ⇔ appointmentAt !== null` is enforced at
 * the HTTP boundary and pinned by domain property test; this use
 * case forwards whatever the caller supplied.
 */
export declare const IssueTicket: (input: IssueTicketInput) => Effect.Effect<Ticket, ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=IssueTicket.d.ts.map