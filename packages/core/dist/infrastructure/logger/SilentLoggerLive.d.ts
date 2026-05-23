import { Effect, Layer } from "effect";
import { Logger } from "../../application/ports/Logger.js";
import type { LogPayload } from "../../domain/errors/Errors.js";
/**
 * Silent {@link Logger} for tests. Drops every payload on the floor;
 * `lastN` retains the most recent emissions so a test can assert on
 * the structured log contract without coupling to a real sink.
 *
 * Production wires {@link WorkersLoggerLive} (ADR-0026), which
 * serialises the same payload as JSON to `console.{info,warn,error}`
 * for Workers Logs ingestion.
 */
type Level = "info" | "warn" | "error";
type Entry = {
    readonly level: Level;
    readonly payload: LogPayload;
};
export type SilentLoggerHandle = {
    readonly layer: Layer.Layer<Logger>;
    readonly emitted: Effect.Effect<readonly Entry[]>;
};
export declare const makeSilentLogger: () => Effect.Effect<SilentLoggerHandle>;
/** Convenience layer when the test does not care about emitted entries. */
export declare const SilentLoggerLive: Layer.Layer<Logger, never, never>;
export {};
//# sourceMappingURL=SilentLoggerLive.d.ts.map