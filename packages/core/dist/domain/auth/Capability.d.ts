import { Schema } from "effect";
import * as ScopeSet from "./ScopeSet.js";
import { type StaffScope } from "./ScopeSet.js";
export { type StaffScope, StaffScopeSchema } from "./ScopeSet.js";
/**
 * Authorisation capability — the witness that a command-issuer has
 * permission to dispatch a particular command. A first-class value at
 * the domain layer (ADR-0033, refined for the queue pivot under
 * ADR-0054 / ADR-0055).
 *
 * Three variants, discriminated by `_tag`:
 *
 *   1. `CustomerCapability` — the `(ticketId, nameKana, phoneLast4)`
 *      tuple a customer types into the cancel / reschedule form. The
 *      bearer can act on *exactly one* ticket (the one matching the
 *      credential triple). Verified by `_authenticate` against the
 *      repository — no session, no cookie, no account (ADR-0054).
 *
 *   2. `StaffCapability` — issued by the staff-side login flow
 *      (ADR-0055). Carries the operator's `StaffId` and a non-empty
 *      list of {@link StaffScope}s spelling out which transitions
 *      the operator may issue. `apply` rejects commands whose
 *      required scope is missing from the bearer's set.
 *
 *   3. `SystemCapability` — emitted by automated processes inside the
 *      Worker itself: `expire` from the QueueShop alarm when a
 *      called ticket's no-show TTL has elapsed; `purge` from the
 *      scheduled PII purge cron. Cannot be faked from outside the
 *      cluster (no external surface produces it).
 *
 * The `_tag` discriminator drives `_authenticate` and the per-command
 * `requiredCapability` matcher in the transitions algebra.
 */
/**
 * Why a System capability was minted. Closed set — every new auto-issued
 * command must justify itself by adding a literal here, which forces an
 * ADR-style review.
 */
export declare const SystemReasonSchema: Schema.Literals<readonly ["expire", "purge"]>;
export type SystemReason = Schema.Schema.Type<typeof SystemReasonSchema>;
export declare const CustomerCapabilitySchema: Schema.Struct<{
    readonly _tag: Schema.Literal<"CustomerCapability">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
}>;
export type CustomerCapability = Schema.Schema.Type<typeof CustomerCapabilitySchema>;
export declare const StaffCapabilitySchema: Schema.Struct<{
    readonly _tag: Schema.Literal<"StaffCapability">;
    readonly staffId: Schema.brand<Schema.String, "StaffId">;
    readonly scopes: Schema.NonEmptyArray<Schema.Literals<readonly ["operate_queue"]>>;
}>;
export type StaffCapability = Schema.Schema.Type<typeof StaffCapabilitySchema>;
export declare const SystemCapabilitySchema: Schema.Struct<{
    readonly _tag: Schema.Literal<"SystemCapability">;
    readonly reason: Schema.Literals<readonly ["expire", "purge"]>;
}>;
export type SystemCapability = Schema.Schema.Type<typeof SystemCapabilitySchema>;
/**
 * Top-level union. `Schema.Union` over `_tag`-discriminated structs
 * yields a discriminated decoder + encoder + total exhaustiveness in
 * `Match.value(...)` consumers.
 */
export declare const CapabilitySchema: Schema.Union<readonly [Schema.Struct<{
    readonly _tag: Schema.Literal<"CustomerCapability">;
    readonly ticketId: Schema.brand<Schema.String, "TicketId">;
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
}>, Schema.Struct<{
    readonly _tag: Schema.Literal<"StaffCapability">;
    readonly staffId: Schema.brand<Schema.String, "StaffId">;
    readonly scopes: Schema.NonEmptyArray<Schema.Literals<readonly ["operate_queue"]>>;
}>, Schema.Struct<{
    readonly _tag: Schema.Literal<"SystemCapability">;
    readonly reason: Schema.Literals<readonly ["expire", "purge"]>;
}>]>;
export type Capability = Schema.Schema.Type<typeof CapabilitySchema>;
/**
 * Subject category, derived from `_tag` for log payloads / audit
 * entries. Call sites read this instead of serialising the full
 * capability (which carries credentials).
 */
export declare const subjectOf: (cap: Capability) => "customer" | "staff" | "system";
/**
 * Materialise a {@link StaffCapability}'s wire-shape `scopes` array into
 * a {@link ScopeSet} so callers can compose / query capabilities via
 * the semilattice's join + has primitives in `O(1)`.
 */
export declare const scopeSetOf: (cap: StaffCapability) => ScopeSet.ScopeSet;
/** Whether a staff capability includes the requested scope. */
export declare const hasScope: (cap: StaffCapability, scope: StaffScope) => boolean;
//# sourceMappingURL=Capability.d.ts.map