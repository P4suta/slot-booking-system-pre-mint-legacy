import { Context } from "effect";
/**
 * Event-sourced repository specialised at the queue's single aggregate
 * (ADR-0051). `Ticket` is the aggregate, `TicketId` the identifier,
 * `TicketEvent` the event variant.
 *
 * Contract:
 *   1. `load(id)` returns the latest folded state plus its revision,
 *      or `AggregateNotFoundError` when storage has no record.
 *   2. `save(id, expected, events, next)` atomically:
 *        - asserts current revision == `expected` (else `ConcurrencyError`)
 *        - appends `events` in order (revision increases by `events.length`)
 *        - persists `next` as the snapshot
 *        - enqueues the events to any side-channel the adapter manages
 *      All four happen inside a single storage transaction.
 *   3. `issue(id, events, next)` is the ticket-issue special case
 *      where there is no prior aggregate; the adapter treats it as
 *      `save(id, 0, events, next)` with extra integrity checks
 *      (e.g. monotonic seq + unique id).
 *   4. `saveBatch(updates)` is the multi-aggregate atomic save used
 *      by `CallBatch` (ADR-0065). The whole `updates` array is
 *      committed in one transaction; if any member's revision check
 *      fails (or any append fails) the entire batch is rolled back
 *      and `ConcurrencyError` carries the offending member's
 *      `(expected, actual)` pair.
 *   5. `findActiveByHandle(handle)` resolves the active-set primary
 *      key (ADR-0069). The pre-terminal set `{Waiting, Called}` is
 *      filtered on `(nameKana, phoneLast4)` for an O(log N) index
 *      lookup; the same method backs both the idempotent
 *      `IssueTicket` early-return and the customer recovery
 *      endpoint `GET /tickets/by-handle`.
 */
export class TicketRepository extends Context.Service()("@booking/core/TicketRepository") {
}
//# sourceMappingURL=EventSourcedRepository.js.map