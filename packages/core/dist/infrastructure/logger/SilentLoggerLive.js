import { Effect, Layer, Ref } from "effect";
import { Logger } from "../../application/ports/Logger.js";
export const makeSilentLogger = () => Effect.map(Ref.make([]), (ref) => {
    const push = (level) => (payload) => Ref.update(ref, (xs) => [...xs, { level, payload }]);
    return {
        layer: Layer.succeed(Logger, Logger.of({
            info: push("info"),
            warn: push("warn"),
            error: push("error"),
        })),
        emitted: Ref.get(ref),
    };
});
/** Convenience layer when the test does not care about emitted entries. */
export const SilentLoggerLive = Layer.succeed(Logger, Logger.of({
    info: () => Effect.void,
    warn: () => Effect.void,
    error: () => Effect.void,
}));
//# sourceMappingURL=SilentLoggerLive.js.map