import { Result, Schema, SchemaGetter } from "effect";
import { summarizeParse } from "../errors/fromParseError.js";
export const brandedString = (config) => {
    // The discriminated union above guarantees exactly one of `pattern`
    // / `predicate` is defined; TS narrows the union into the matching
    // arm and the indexed reads below are total.
    const refined = config.pattern !== undefined
        ? Schema.String.check(Schema.isPattern(config.pattern))
        : Schema.String.check(Schema.makeFilter(config.predicate));
    const branded = refined.pipe(Schema.brand(config.brand));
    const schema = config.normalize === undefined
        ? branded
        : Schema.String.pipe(Schema.decodeTo(branded, {
            decode: SchemaGetter.transform(config.normalize),
            encode: SchemaGetter.transform((s) => s),
        }));
    const decode = Schema.decodeUnknownResult(schema);
    const parse = (raw) => Result.mapError(decode(raw), (e) => new config.errorClass({ reason: summarizeParse(e) }));
    return { schema, parse };
};
//# sourceMappingURL=_brandedString.js.map