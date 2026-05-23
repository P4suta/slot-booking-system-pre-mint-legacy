import { Result, Schema } from "effect";
import { typeid } from "typeid-js";
import { InvalidEntityIdError } from "../errors/Errors.js";
/**
 * TypeID-shaped entity identifiers, branded so they cannot be
 * mistakenly substituted for one another (ADR-0003).
 *
 * Internal representation is the canonical TypeID string
 * `<prefix>_<ULID>`. Each id is materialised as an `Effect.Schema` so
 * the type, runtime decoder, and `Schema.is` predicate all derive
 * from a single declaration. The kind set is fixed by the
 * {@link ENTITY_KIND_TAG} map below — `Id<"tkt">` is `TicketId`,
 * `Id<"tev">` is `TicketEventId`, etc.
 */
const ENTITY_KIND_TAG = {
    tkt: "TicketId",
    tev: "TicketEventId",
    staf: "StaffId",
    audt: "AuditLogId",
    idem: "IdempotencyKeyId",
    bch: "BatchId",
};
/** Tuple enumerating every {@link EntityKind}. Useful for property tests. */
export const ALL_ENTITY_KINDS = [
    "tkt",
    "tev",
    "staf",
    "audt",
    "idem",
    "bch",
];
/* -------------------------------------------------------------------------- */
/* Generic schema / parser / generator                                         */
/* -------------------------------------------------------------------------- */
const idSchema = (prefix) => Schema.String.check(Schema.isPattern(new RegExp(`^${prefix}_[0-9a-z]{26}$`))).pipe(Schema.brand(ENTITY_KIND_TAG[prefix]));
/**
 * Result-flavoured parser for any {@link EntityKind}. Consumers use the
 * per-kind alias (`parseTicketId`, `parseStaffId`, …); the shared
 * generic exists so the kind table is the only place to register a new
 * id type.
 */
export const parseId = (prefix) => (s) => {
    const decoded = Schema.decodeUnknownResult(idSchema(prefix))(s);
    if (Result.isFailure(decoded)) {
        return Result.fail(new InvalidEntityIdError({ expectedPrefix: prefix, received: s }));
    }
    return Result.succeed(decoded.success);
};
/**
 * Mint a fresh `Id<E>` for the given prefix using `typeid-js`. The
 * production runtime wires the IdGenerator port to this helper; tests
 * use a deterministic counter via `DeterministicIdGeneratorLive`.
 */
const newId = (prefix) => () => typeid(prefix).toString();
/* -------------------------------------------------------------------------- */
/* Per-kind aliases.                                                           */
/* -------------------------------------------------------------------------- */
export const TicketIdSchema = idSchema("tkt");
export const parseTicketId = parseId("tkt");
export const newTicketId = newId("tkt");
export const TicketEventIdSchema = idSchema("tev");
export const parseTicketEventId = parseId("tev");
export const newTicketEventId = newId("tev");
export const StaffIdSchema = idSchema("staf");
export const parseStaffId = parseId("staf");
export const newStaffId = newId("staf");
export const AuditLogIdSchema = idSchema("audt");
export const parseAuditLogId = parseId("audt");
export const newAuditLogId = newId("audt");
export const IdempotencyKeyIdSchema = idSchema("idem");
export const parseIdempotencyKeyId = parseId("idem");
export const newIdempotencyKeyId = newId("idem");
export const BatchIdSchema = idSchema("bch");
export const parseBatchId = parseId("bch");
export const newBatchId = newId("bch");
//# sourceMappingURL=EntityId.js.map