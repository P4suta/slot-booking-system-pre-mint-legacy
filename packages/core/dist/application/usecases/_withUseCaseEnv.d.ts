import type { Temporal } from "@js-temporal/polyfill";
import { Effect } from "effect";
import type { ConcurrencyError, DomainError, StorageError } from "../../domain/errors/Errors.js";
import type { Ticket, TicketState, TicketT } from "../../domain/queue/Ticket.js";
import { type ApplyResult, type TicketCommand } from "../../domain/queue/transitions.js";
import type { TicketEventId, TicketId } from "../../domain/types/EntityId.js";
import { Clock } from "../ports/Clock.js";
import { type LoadedAggregate, TicketRepository } from "../ports/EventSourcedRepository.js";
import { IdGenerator } from "../ports/IdGenerator.js";
import { Logger } from "../ports/Logger.js";
/**
 * Six queue use cases all open with the same four-port acquisition.
 * `useCaseEnv` collects them into a record so call sites that need
 * direct access (tests, future use cases) can destructure once.
 * Reader-monad / applicative-functor pattern: the four `yield*` calls
 * compose under `Effect`'s applicative product.
 */
export declare const useCaseEnv: Effect.Effect<{
    readonly clock: {
        readonly nowInstant: Effect.Effect<Temporal.Instant>;
    };
    readonly idgen: {
        readonly newTicketId: Effect.Effect<TicketId>;
        readonly newTicketEventId: Effect.Effect<TicketEventId>;
        readonly newStaffId: Effect.Effect<import("../../index.js").StaffId>;
        readonly newAuditLogId: Effect.Effect<import("../../index.js").AuditLogId>;
        readonly newIdempotencyKeyId: Effect.Effect<import("../../index.js").IdempotencyKeyId>;
        readonly newBatchId: Effect.Effect<import("../../index.js").BatchId>;
    };
    readonly repo: {
        readonly load: (id: TicketId) => Effect.Effect<LoadedAggregate<Ticket>, import("../../index.js").AggregateNotFoundError | StorageError>;
        readonly save: (id: TicketId, expected: number, events: import("../index.js").NonEmptyReadonlyArray<import("../../index.js").TicketEvent>, next: Ticket) => Effect.Effect<void, ConcurrencyError | StorageError>;
        readonly issue: (id: TicketId, events: import("../index.js").NonEmptyReadonlyArray<import("../../index.js").TicketEvent>, next: Ticket) => Effect.Effect<void, ConcurrencyError | StorageError>;
        readonly saveBatch: (updates: import("../index.js").NonEmptyReadonlyArray<import("../index.js").BatchedSave>) => Effect.Effect<void, ConcurrencyError | StorageError>;
        readonly nextSeq: () => Effect.Effect<number, StorageError>;
        readonly listAll: () => Effect.Effect<readonly Ticket[], StorageError>;
        readonly findActiveByHandle: (handle: import("../../index.js").CustomerHandle) => Effect.Effect<Ticket | null, StorageError>;
    };
    readonly logger: {
        readonly info: (payload: import("../../index.js").LogPayload) => Effect.Effect<void>;
        readonly warn: (payload: import("../../index.js").LogPayload) => Effect.Effect<void>;
        readonly error: (payload: import("../../index.js").LogPayload) => Effect.Effect<void>;
    };
}, never, Clock | TicketRepository | IdGenerator | Logger>;
/**
 * Identifier triplet emitted into the audit log alongside successful
 * state transitions. Matches `infoPayload`'s shape (ADR-0009 / ADR-0026).
 */
export type LogEntry = {
    readonly tag: string;
    readonly code: string;
    readonly data: Readonly<Record<string, unknown>>;
};
/**
 * Combinator for the "loaded → apply transition → save with revision
 * check → emit info log" tail shared by `CallNext` / `MarkServed` /
 * `MarkNoShow` / `CancelTicket` / `Recall`. The use-case body keeps
 * its guards and pre-conditions; `applyAndPersist` owns the four-port
 * acquisition plus the `repo.save` + `logger.info` epilogue.
 *
 * The `apply` continuation is intentionally pure — it receives the
 * loaded state, the wall-clock instant, and a freshly-minted event id,
 * and returns the next ticket plus the emitted event. Variant inputs
 * (actor, reason, …) are closed over by the caller so the combinator
 * stays uniform across the five tail-identical use cases.
 */
export declare const applyAndPersist: ({ loaded, apply, log, }: {
    readonly loaded: LoadedAggregate<Ticket>;
    readonly apply: (at: Temporal.Instant, eventId: TicketEventId) => ApplyResult;
    readonly log: LogEntry;
}) => Effect.Effect<Ticket, ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
/**
 * Sibling combinator for `IssueTicket`. Mints a fresh ticket id +
 * monotonic seq, hands them to the pure `apply` continuation, and
 * persists via `repo.issue` (which has no revision precondition since
 * the aggregate is brand new). Shares the same Clock/IdGenerator/Logger
 * acquisition + audit-log epilogue with `applyAndPersist`.
 */
export declare const issueAndPersist: ({ apply, log, }: {
    readonly apply: (id: TicketId, eventId: TicketEventId, at: Temporal.Instant, seq: number) => ApplyResult;
    readonly log: (out: {
        readonly id: TicketId;
        readonly seq: number;
    }) => LogEntry;
}) => Effect.Effect<Ticket, ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
/**
 * The Kleisli combinator for tail-identical queue commands —
 * ADR-0080 part 1.
 *
 * `MarkServed` / `MarkPendingNoShow` / `MarkNoShow` / `Recall` /
 * `CallSpecific` (and others further along the train) repeat the
 * same five-line tail:
 *
 *   1. load aggregate by id (`loadOrTicketNotFound`)
 *   2. terminal-state short-circuit (`guardActive` from transitions.ts)
 *   3. source-state narrow (`if state ≠ X → invalidTransition`)
 *   4. capture the narrowed `loaded.state` as the source variant
 *   5. delegate to `applyAndPersist` with the variant-specific
 *      `apply` continuation
 *
 * `runCommand` collapses all five into a single combinator: the
 * caller passes `from` (the accepted source state literal or
 * union) plus the `apply` continuation, and inherits a narrowed
 * `TicketT<S>` argument in `apply`. The runtime check
 * (`from.includes(state)`) is unavoidable — TypeScript can't relate
 * `Array.includes` to type narrowing — but the cast inside the
 * combinator pins the variant exactly once.
 *
 * The combinator is a Kleisli arrow over `Effect`'s `>>=`: it
 * lifts the pure pre-condition predicate (`source ∈ from`) into
 * the effectful command pipeline, leaving the persistence epilogue
 * (`applyAndPersist`) untouched.
 */
export type CommandSpec<S extends TicketState> = {
    readonly ticketId: TicketId;
    /** Canonical command name — used both for InvalidStateTransition errors and the audit log tag. */
    readonly command: TicketCommand;
    readonly from: S | readonly [S, ...S[]];
    readonly apply: (source: TicketT<S>, at: Temporal.Instant, eventId: TicketEventId) => ApplyResult;
    /** Code + data payload — the LogEntry's `tag` is derived from `command`. */
    readonly code: string;
    readonly data: Readonly<Record<string, unknown>>;
};
export declare const runCommand: <S extends TicketState>(spec: CommandSpec<S>) => Effect.Effect<Ticket, DomainError | ConcurrencyError | StorageError, Clock | IdGenerator | TicketRepository | Logger>;
//# sourceMappingURL=_withUseCaseEnv.d.ts.map