import { Result, Schema } from "effect";
import { InvalidBusinessTimeZoneError } from "../errors/Errors.js";
/**
 * A5/ADR-0103 round 2 — IANA time-zone validator without a wall-
 * clock read. The previous implementation routed through
 * `Temporal.Now.zonedDateTimeISO(s)`, which threw on unknown
 * zones but also (a) requires the polyfill at every call site,
 * (b) reads `Temporal.Now` and so cannot be exercised
 * deterministically inside `vi.useFakeTimers()` test bodies, and
 * (c) becomes a moving target if the polyfill ships a Temporal
 * proposal change. `Intl.DateTimeFormat` is the canonical IANA
 * TZ namespace, throws `RangeError` on an unknown id, and never
 * reads the system clock.
 */
const isValidIanaTimeZone = (s) => {
    try {
        new Intl.DateTimeFormat(undefined, { timeZone: s });
        return true;
    }
    catch {
        return false;
    }
};
/**
 * IANA time-zone identifier of the deployment, branded so it cannot
 * be confused with an arbitrary string. Validated by constructing
 * an `Intl.DateTimeFormat` over the candidate id, which throws on
 * unknown zones — no wall-clock read.
 */
export const BusinessTimeZoneSchema = Schema.String.check(Schema.makeFilter(isValidIanaTimeZone)).pipe(Schema.brand("BusinessTimeZone"));
const decode = Schema.decodeUnknownResult(BusinessTimeZoneSchema);
export const parseBusinessTimeZone = (raw) => Result.mapError(decode(raw), () => new InvalidBusinessTimeZoneError({ value: raw }));
//# sourceMappingURL=BusinessTimeZone.js.map