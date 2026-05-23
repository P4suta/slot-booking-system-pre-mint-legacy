import { Context, type Effect } from "effect";
import type { LogPayload } from "../../domain/errors/Errors.js";
declare const Logger_base: Context.ServiceClass<Logger, "@booking/core/Logger", {
    readonly info: (payload: LogPayload) => Effect.Effect<void>;
    readonly warn: (payload: LogPayload) => Effect.Effect<void>;
    readonly error: (payload: LogPayload) => Effect.Effect<void>;
}>;
/**
 * Structured logger port. Methods take a {@link LogPayload}-shaped record so
 * the log surface stays uniform across info/warn/error severities and so
 * sinks can rely on `_tag`, `code`, `severity`, `traceId`, `data` being
 * present (ADR-0009 forbids customer PII in any field).
 */
export declare class Logger extends Logger_base {
}
export {};
//# sourceMappingURL=Logger.d.ts.map