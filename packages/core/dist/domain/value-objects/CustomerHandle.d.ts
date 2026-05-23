import { Result, Schema } from "effect";
import type { NonEmptyReadonlyArray } from "effect/Array";
import type { DomainError } from "../errors/Errors.js";
import { type NameKana } from "./NameKana.js";
import { type PhoneLast4 } from "./PhoneLast4.js";
/**
 * Anonymous customer identity for the queue domain (ADR-0054). The
 * `(nameKana, phoneLast4)` pair is the weakest credential that still
 * keeps a ticket-id enumeration attack from mutating someone else's
 * waiting position: an attacker who guesses a valid `TicketId` still
 * cannot cancel the ticket without the matching name-kana / last-4.
 *
 * No session, no cookie, no account. The frontend keeps the handle in
 * a URL fragment (`#name=…&p=…`) which never reaches the worker logs;
 * the worker accepts the handle on every mutation and verifies it
 * against the ticket's stored kana / phone-last-4.
 */
export declare const CustomerHandleSchema: Schema.Struct<{
    readonly nameKana: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
    readonly phoneLast4: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
}>;
export type CustomerHandle = Schema.Schema.Type<typeof CustomerHandleSchema>;
/**
 * Lift two raw strings (typically form input) into a validated
 * {@link CustomerHandle} with **error accumulation**: both fields
 * are parsed independently and every failure is reported, so a UI
 * showing the form errors next to each input gets the full set on
 * a single submit. The boundary parser favours operator-friendly
 * feedback over fail-fast cost.
 */
export declare const parseCustomerHandle: (nameKana: string, phoneLast4: string) => Result.Result<CustomerHandle, NonEmptyReadonlyArray<DomainError>>;
/**
 * Fail-fast variant for adapter call sites that surface only the
 * first error (DO RPC paths, internal use cases that don't render
 * a form). Mirrors {@link parseCustomerHandle} otherwise.
 */
export declare const parseCustomerHandleStrict: (nameKana: string, phoneLast4: string) => Result.Result<CustomerHandle, DomainError>;
/**
 * Constant-time string equality folded over UTF-16 code units. The
 * length-mismatch early-exit is the only data-dependent branch and
 * runs *before* secret material reaches the comparator, matching
 * the convention `apps/default/src/server/security/timingSafeEqual.ts`
 * uses for the staff token (ADR-0058 §CWE-208). The XOR fold means
 * the loop body is independent of the secret at the branch level —
 * an attacker cannot infer prefix-match length from response timing.
 *
 * Why an inline copy lives in the domain layer: the customer
 * authentication path (`authenticateCustomer`, `equalsCustomerHandle`)
 * runs inside the core domain, which has no Workers-side
 * dependencies. The implementation is identical to the staff helper
 * and the pair is pinned to stay drift-free by the symmetric
 * matrix test (`packages/core/test/value-objects/CustomerHandle.test.ts`).
 */
export declare const constantTimeStringEqual: (a: string, b: string) => boolean;
/**
 * Equality on the structural pair. Two handles match iff both
 * components are equal as branded scalars (string equality after
 * normalisation has already happened during parsing).
 *
 * Both component checks always run — the operator-`||` short-circuit
 * lives at the post-evaluation `if`, after both `constantTimeStringEqual`
 * calls have returned. This closes the timing channel that would
 * otherwise distinguish "kana wrong" from "kana right + phone wrong"
 * during `/api/v1/tickets/me` brute force on the kana+last4 pair.
 */
export declare const equalsCustomerHandle: (a: CustomerHandle, b: CustomerHandle) => boolean;
export type { NameKana, PhoneLast4 };
//# sourceMappingURL=CustomerHandle.d.ts.map