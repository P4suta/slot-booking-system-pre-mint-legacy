import { Match, Schema } from "effect";
import { StaffIdSchema, TicketIdSchema } from "../types/EntityId.js";
import { NameKanaSchema } from "../value-objects/NameKana.js";
import { PhoneLast4Schema } from "../value-objects/PhoneLast4.js";
import * as ScopeSet from "./ScopeSet.js";
import { StaffScopeSchema } from "./ScopeSet.js";
export { StaffScopeSchema } from "./ScopeSet.js";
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
export const SystemReasonSchema = Schema.Literals(["expire", "purge"]);
export const CustomerCapabilitySchema = Schema.Struct({
    _tag: Schema.Literal("CustomerCapability"),
    ticketId: TicketIdSchema,
    nameKana: NameKanaSchema,
    phoneLast4: PhoneLast4Schema,
});
export const StaffCapabilitySchema = Schema.Struct({
    _tag: Schema.Literal("StaffCapability"),
    staffId: StaffIdSchema,
    scopes: Schema.NonEmptyArray(StaffScopeSchema),
});
export const SystemCapabilitySchema = Schema.Struct({
    _tag: Schema.Literal("SystemCapability"),
    reason: SystemReasonSchema,
});
/**
 * Top-level union. `Schema.Union` over `_tag`-discriminated structs
 * yields a discriminated decoder + encoder + total exhaustiveness in
 * `Match.value(...)` consumers.
 */
export const CapabilitySchema = Schema.Union([
    CustomerCapabilitySchema,
    StaffCapabilitySchema,
    SystemCapabilitySchema,
]);
/**
 * Subject category, derived from `_tag` for log payloads / audit
 * entries. Call sites read this instead of serialising the full
 * capability (which carries credentials).
 */
export const subjectOf = Match.type().pipe(Match.discriminator("_tag")("CustomerCapability", () => "customer"), Match.discriminator("_tag")("StaffCapability", () => "staff"), Match.discriminator("_tag")("SystemCapability", () => "system"), Match.exhaustive);
/**
 * Materialise a {@link StaffCapability}'s wire-shape `scopes` array into
 * a {@link ScopeSet} so callers can compose / query capabilities via
 * the semilattice's join + has primitives in `O(1)`.
 */
export const scopeSetOf = (cap) => ScopeSet.fromScopes(cap.scopes);
/** Whether a staff capability includes the requested scope. */
export const hasScope = (cap, scope) => ScopeSet.hasScope(scopeSetOf(cap), scope);
//# sourceMappingURL=Capability.js.map