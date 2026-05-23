import { type Brand, Result, Schema } from "effect";
import type { DomainError } from "../errors/Errors.js";
/**
 * Common shape for "branded ASCII / Unicode string with optional
 * pre-decode normalisation and a domain-specific error class".
 *
 *   - `Schema.String.check(...)` produces a refined string; the
 *     refinement is either a regex (`Schema.isPattern`) for codepoint
 *     shape or an opaque `Schema.makeFilter(predicate)` for length /
 *     normalisation invariants;
 *   - `Schema.brand(tag)` lifts the refinement to a phantom brand;
 *   - optional `normalize` runs through `Schema.decodeTo +
 *     SchemaGetter.transform` before the brand check;
 *   - `Schema.decodeUnknownResult` + `summarizeParse` wraps the parse
 *     failure in a tagged `DomainError` subtype.
 *
 * ```ts
 * const phone = brandedString({
 *   brand: "PhoneLast4",
 *   pattern: /^\d{4}$/,
 *   errorClass: InvalidPhoneLast4Error,
 * })
 * ```
 */
type BrandedStringCommon<B extends string, E extends DomainError> = {
    readonly brand: B;
    /** Optional pre-decode normalisation (NFC/NFKC, trim, control-strip, …). */
    readonly normalize?: (s: string) => string;
    /** Domain error constructor used to wrap the underlying parse failure. */
    readonly errorClass: new (input: {
        readonly reason: string;
    }) => E;
};
/**
 * Discriminated-union config: every call site supplies exactly one of
 * `pattern` (regex refinement) or `predicate` (opaque refinement).
 * Forbidding "neither" at the type level removes the structurally
 * unreachable fallback arm in {@link brandedString}.
 */
type BrandedStringConfig<B extends string, E extends DomainError> = (BrandedStringCommon<B, E> & {
    readonly pattern: RegExp;
    readonly predicate?: undefined;
}) | (BrandedStringCommon<B, E> & {
    readonly pattern?: undefined;
    readonly predicate: (s: string) => boolean;
});
type BrandedString<B extends string> = string & Brand.Brand<B>;
export type BrandedStringResult<B extends string> = {
    readonly schema: Schema.Codec<BrandedString<B>, string>;
    readonly parse: (raw: unknown) => Result.Result<BrandedString<B>, DomainError>;
};
export declare const brandedString: <B extends string, E extends DomainError>(config: BrandedStringConfig<B, E>) => BrandedStringResult<B>;
export {};
//# sourceMappingURL=_brandedString.d.ts.map