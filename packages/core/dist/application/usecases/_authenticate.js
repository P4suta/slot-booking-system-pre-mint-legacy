import { Effect } from "effect";
import { PhoneMismatchError, TicketNotFoundError, } from "../../domain/errors/Errors.js";
import { equalsCustomerHandle, } from "../../domain/value-objects/CustomerHandle.js";
import { TicketRepository } from "../ports/EventSourcedRepository.js";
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
export const authenticateCustomer = (ticketId, handle) => Effect.gen(function* () {
    const repo = yield* TicketRepository;
    const loaded = yield* repo
        .load(ticketId)
        .pipe(Effect.catchTag("AggregateNotFound", () => Effect.fail(new TicketNotFoundError({}))));
    const t = loaded.state;
    // Constant-time compare via `equalsCustomerHandle` (CWE-208).
    // A timing-leaky `===` would let an attacker who already has
    // the ticketId narrow the (nameKana, phoneLast4) pair faster
    // than the rate-limit allows.
    const stored = { nameKana: t.nameKana, phoneLast4: t.phoneLast4 };
    if (!equalsCustomerHandle(stored, handle)) {
        return yield* Effect.fail(new PhoneMismatchError({}));
    }
    return loaded;
});
/**
 * Surface a non-found ticket as `TicketNotFoundError` for staff
 * commands too. The staff dashboard already passes the id through;
 * this helper just retags the storage miss for consistent error
 * narration.
 */
export const loadOrTicketNotFound = (ticketId) => Effect.gen(function* () {
    const repo = yield* TicketRepository;
    return yield* repo
        .load(ticketId)
        .pipe(Effect.catchTag("AggregateNotFound", () => Effect.fail(new TicketNotFoundError({}))));
});
//# sourceMappingURL=_authenticate.js.map