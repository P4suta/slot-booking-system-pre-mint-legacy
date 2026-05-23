import { Result, Schema } from "effect";
import { type DomainError } from "../errors/Errors.js";
/**
 * IANA time-zone identifier of the deployment, branded so it cannot
 * be confused with an arbitrary string. Validated by constructing
 * an `Intl.DateTimeFormat` over the candidate id, which throws on
 * unknown zones — no wall-clock read.
 */
export declare const BusinessTimeZoneSchema: Schema.brand<Schema.String, "BusinessTimeZone">;
export type BusinessTimeZone = Schema.Schema.Type<typeof BusinessTimeZoneSchema>;
export declare const parseBusinessTimeZone: (raw: string) => Result.Result<BusinessTimeZone, DomainError>;
//# sourceMappingURL=BusinessTimeZone.d.ts.map