import { Layer } from "effect";
import { IdGenerator } from "../../application/ports/IdGenerator.js";
/**
 * Production adapter for `IdGenerator`. Each method delegates to the
 * `typeid-js`-backed mint helper from `domain/types/EntityId.ts`,
 * which produces TypeID + Crockford-Base32 strings (ADR-0003).
 */
export declare const UlidIdGeneratorLive: Layer.Layer<IdGenerator, never, never>;
//# sourceMappingURL=UlidIdGeneratorLive.d.ts.map