import { Schema } from "effect";
export declare const PhoneLast4Schema: Schema.Codec<string & import("effect/Brand").Brand<"PhoneLast4">, string, never, never>;
export type PhoneLast4 = Schema.Schema.Type<typeof PhoneLast4Schema>;
export declare const isPhoneLast4: (value: string) => value is PhoneLast4;
export declare const parsePhoneLast4: (raw: unknown) => import("effect/Result").Result<string & import("effect/Brand").Brand<"PhoneLast4">, import("../index.js").DomainError>;
//# sourceMappingURL=PhoneLast4.d.ts.map