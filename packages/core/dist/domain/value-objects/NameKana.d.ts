import type { Schema } from "effect";
/**
 * Normalise raw input: NFKC fold (half-width → full-width), collapse any
 * mix of ASCII / full-width whitespace into a single ASCII space, then
 * trim. Idempotent: `normalizeNameKana(normalizeNameKana(x)) === normalizeNameKana(x)`.
 */
export declare const normalizeNameKana: (raw: string) => string;
export declare const NameKanaSchema: Schema.Codec<string & import("effect/Brand").Brand<"NameKana">, string, never, never>;
export type NameKana = Schema.Schema.Type<typeof NameKanaSchema>;
export declare const parseNameKana: (raw: unknown) => import("effect/Result").Result<string & import("effect/Brand").Brand<"NameKana">, import("../index.js").DomainError>;
//# sourceMappingURL=NameKana.d.ts.map