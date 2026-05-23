import { Layer } from "effect";
import { LogSampler } from "../../application/ports/LogSampler.js";
import { RuntimeMode } from "../../application/ports/RuntimeMode.js";
import type { ErrorSeverity } from "../../domain/errors/Errors.js";
/**
 * Env-indexed adapter factory selecting `devShouldEmit` /
 * rates-based `prodEmitter` from the resolved {@link RuntimeMode}.
 * The selection is the categorical bind of
 * `Reader RuntimeMode (Layer LogSampler)` lifted through
 * `Layer.unwrap` (ADR-0042 / ADR-0043).
 *
 * Currying the prod rates lets a worker entrypoint feed env-derived
 * sampling rates (`LOG_SAMPLE_VALIDATION`, `LOG_SAMPLE_DOMAIN`,
 * `LOG_SAMPLE_INFRA`) into the layer at construction time without
 * baking the values into the source tree.
 */
export declare const makeLogSamplerLive: (prodRates: Readonly<Record<ErrorSeverity, number>>) => Layer.Layer<LogSampler, never, RuntimeMode>;
/**
 * Default layer wired with {@link PROD_RATES}. Existing call sites
 * keep their `Effect.provide(LogSamplerLive)` shape; a worker that
 * needs env-driven rates calls `makeLogSamplerLive(envRates)`
 * instead.
 */
export declare const LogSamplerLive: Layer.Layer<LogSampler, never, RuntimeMode>;
/**
 * Pure-passthrough sampler exported for test fixtures and the
 * synchronous yoga plugin chain. Mirrors the
 * `devRedactCause` / `prodRedactCause` standalone-export pattern
 * established by `ErrorRedactionLive`.
 */
export declare const passThroughSampler: (_severity: ErrorSeverity) => boolean;
/** Severity table accessor — exposed so tests can assert the rates. */
export declare const prodSamplingRates: () => Readonly<Record<ErrorSeverity, number>>;
//# sourceMappingURL=LogSamplerLive.d.ts.map