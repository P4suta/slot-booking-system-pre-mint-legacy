import { type Brand, Result, Schema } from "effect";
import { type DomainError } from "../errors/Errors.js";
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
declare const ENTITY_KIND_TAG: {
    readonly tkt: "TicketId";
    readonly tev: "TicketEventId";
    readonly staf: "StaffId";
    readonly audt: "AuditLogId";
    readonly idem: "IdempotencyKeyId";
    readonly bch: "BatchId";
};
/** Stable union of every TypeID prefix the system mints. */
export type EntityKind = keyof typeof ENTITY_KIND_TAG;
type EntityTag<E extends EntityKind> = (typeof ENTITY_KIND_TAG)[E];
/**
 * Higher-kinded brand. `Id<"tkt">` ≡ `string & Brand<"TicketId">`.
 * Two distinct kinds yield mutually-disjoint branded types, even
 * though the runtime representation is plain `string` for both.
 */
export type Id<E extends EntityKind> = string & Brand.Brand<EntityTag<E>>;
/** Tuple enumerating every {@link EntityKind}. Useful for property tests. */
export declare const ALL_ENTITY_KINDS: readonly ["tkt", "tev", "staf", "audt", "idem", "bch"];
/**
 * Result-flavoured parser for any {@link EntityKind}. Consumers use the
 * per-kind alias (`parseTicketId`, `parseStaffId`, …); the shared
 * generic exists so the kind table is the only place to register a new
 * id type.
 */
export declare const parseId: <E extends EntityKind>(prefix: E) => (s: string) => Result.Result<Id<E>, DomainError>;
export declare const TicketIdSchema: Schema.brand<Schema.String, "TicketId">;
export type TicketId = Schema.Schema.Type<typeof TicketIdSchema>;
export declare const parseTicketId: (s: string) => Result.Result<Id<"tkt">, DomainError>;
export declare const newTicketId: () => Id<"tkt">;
export declare const TicketEventIdSchema: Schema.brand<Schema.String, "TicketEventId">;
export type TicketEventId = Schema.Schema.Type<typeof TicketEventIdSchema>;
export declare const parseTicketEventId: (s: string) => Result.Result<Id<"tev">, DomainError>;
export declare const newTicketEventId: () => Id<"tev">;
export declare const StaffIdSchema: Schema.brand<Schema.String, "StaffId">;
export type StaffId = Schema.Schema.Type<typeof StaffIdSchema>;
export declare const parseStaffId: (s: string) => Result.Result<Id<"staf">, DomainError>;
export declare const newStaffId: () => Id<"staf">;
export declare const AuditLogIdSchema: Schema.brand<Schema.String, "AuditLogId">;
export type AuditLogId = Schema.Schema.Type<typeof AuditLogIdSchema>;
export declare const parseAuditLogId: (s: string) => Result.Result<Id<"audt">, DomainError>;
export declare const newAuditLogId: () => Id<"audt">;
export declare const IdempotencyKeyIdSchema: Schema.brand<Schema.String, "IdempotencyKeyId">;
export type IdempotencyKeyId = Schema.Schema.Type<typeof IdempotencyKeyIdSchema>;
export declare const parseIdempotencyKeyId: (s: string) => Result.Result<Id<"idem">, DomainError>;
export declare const newIdempotencyKeyId: () => Id<"idem">;
export declare const BatchIdSchema: Schema.brand<Schema.String, "BatchId">;
export type BatchId = Schema.Schema.Type<typeof BatchIdSchema>;
export declare const parseBatchId: (s: string) => Result.Result<Id<"bch">, DomainError>;
export declare const newBatchId: () => Id<"bch">;
export {};
//# sourceMappingURL=EntityId.d.ts.map