import { Layer } from "effect";
import { TicketRepository } from "../../application/ports/EventSourcedRepository.js";
/**
 * In-memory adapter for the queue's `TicketRepository`. Backed by a
 * single `Ref<Map<TicketId, Row>>` plus a monotonic seq counter and
 * an append-only event log; used by domain unit tests. The
 * Cloudflare-DurableObject adapter writes the same contract on top
 * of `ctx.storage.sql`.
 */
/**
 * Default snapshot cadence — matches the DO adapter so the in-memory
 * mirror exercises the same load-replay path under test. Lifted to a
 * factory parameter so tests can pin a smaller K to drive the
 * snapshot boundary inside a realistic ticket lifecycle.
 */
export declare const DEFAULT_SNAPSHOT_INTERVAL = 200;
/**
 * Layer factory parametrised by the snapshot interval. Production
 * uses {@link InMemoryTicketRepositoryLive} (K=200); tests that need
 * to assert the snapshot path is exercised pass a small K (e.g. 2)
 * so a 3-event Issue / Call / Served lifecycle reaches a snapshot
 * boundary.
 */
export declare const makeInMemoryTicketRepositoryLive: (snapshotInterval?: number) => Layer.Layer<TicketRepository, never, never>;
export declare const InMemoryTicketRepositoryLive: Layer.Layer<TicketRepository, never, never>;
//# sourceMappingURL=InMemoryEventSourcedRepositoryLive.d.ts.map