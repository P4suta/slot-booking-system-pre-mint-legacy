import { Layer } from "effect";
import { Clock } from "../../application/ports/Clock.js";
/**
 * Production wiring of the {@link Clock} port. Each `nowInstant` read
 * delegates to `Temporal.Now.instant()` — the same API the rest of the
 * domain uses for time arithmetic, ensuring no drift between layers.
 */
export declare const SystemClockLive: Layer.Layer<Clock, never, never>;
//# sourceMappingURL=SystemClockLive.d.ts.map