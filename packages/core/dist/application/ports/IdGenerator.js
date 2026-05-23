import { Context } from "effect";
/**
 * Centralised id generation. Production wires {@link IdGenerator} to
 * TypeID + Crockford-Base32 (`UlidIdGeneratorLive`); tests wire a
 * seeded counter (`DeterministicIdGeneratorLive`) so property tests
 * are reproducible. The kind set covers the five identifiers the
 * queue domain mints: Ticket, TicketEvent, Staff, AuditLog,
 * IdempotencyKey.
 */
export class IdGenerator extends Context.Service()("@booking/core/IdGenerator") {
}
//# sourceMappingURL=IdGenerator.js.map