import type { Temporal } from "@js-temporal/polyfill";
import { Context, type Effect } from "effect";
declare const Clock_base: Context.ServiceClass<Clock, "@booking/core/Clock", {
    readonly nowInstant: Effect.Effect<Temporal.Instant>;
}>;
/**
 * Wall-clock side effect, abstracted as an `Effect.Tag`.
 *
 * Production wires {@link Clock} to a `Temporal.Now`-based implementation
 * (`SystemClockLive`); tests wire a deterministic, advanceable clock to
 * remove timing nondeterminism (ADR-0008).
 */
export declare class Clock extends Clock_base {
}
export {};
//# sourceMappingURL=Clock.d.ts.map