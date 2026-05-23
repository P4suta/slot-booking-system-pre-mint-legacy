import { Context } from "effect";
/**
 * Pseudo-random number side effect, abstracted as an `Effect.Tag`.
 * Production wires `Random` to a non-deterministic source
 * (`Math.random` or `crypto.getRandomValues`); tests provide a
 * deterministic stream so jitter-aware policies become reproducible.
 *
 * Distinct from the `effect/Random` module to keep the port surface
 * narrow (`next: Effect<number>` returning `[0, 1)`) and to avoid
 * coupling consumers to the upstream's wider API.
 */
export class Random extends Context.Service()("@booking/core/Random") {
}
//# sourceMappingURL=Random.js.map