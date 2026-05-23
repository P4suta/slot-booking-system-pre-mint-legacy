import type { Schema } from "effect";
/**
 * Normalise raw input: NFC fold, strip C0/C1/DEL controls (keeping `\t`
 * and `\n`), then trim. Idempotent.
 */
export declare const normalizeFreeText: (raw: string) => string;
export declare const FreeTextSchema: Schema.Codec<string & import("effect/Brand").Brand<"FreeText">, string, never, never>;
export type FreeText = Schema.Schema.Type<typeof FreeTextSchema>;
export declare const parseFreeText: (raw: unknown) => import("effect/Result").Result<string & import("effect/Brand").Brand<"FreeText">, import("../index.js").DomainError>;
//# sourceMappingURL=FreeText.d.ts.map