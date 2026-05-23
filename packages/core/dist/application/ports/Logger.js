import { Context } from "effect";
/**
 * Structured logger port. Methods take a {@link LogPayload}-shaped record so
 * the log surface stays uniform across info/warn/error severities and so
 * sinks can rely on `_tag`, `code`, `severity`, `traceId`, `data` being
 * present (ADR-0009 forbids customer PII in any field).
 */
export class Logger extends Context.Service()("@booking/core/Logger") {
}
//# sourceMappingURL=Logger.js.map