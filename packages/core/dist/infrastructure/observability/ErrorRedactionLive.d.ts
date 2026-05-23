import { Layer } from "effect";
import { ErrorRedaction } from "../../application/ports/ErrorRedaction.js";
import { RuntimeMode } from "../../application/ports/RuntimeMode.js";
/**
 * Dev-side redactor — exposes a `{name, message, stack[0..3],
 * originalTag?}` preview so the operator can chase the cause without
 * server-side log access. Exported standalone so synchronous adapters
 * (HTTP error envelope, OTel exception event) can reuse the canonical
 * definition without spinning up an Effect runtime.
 */
export declare const devRedactCause: (cause: unknown) => Record<string, unknown>;
/**
 * Prod-side redactor — identity-zero (categorical terminal object on
 * the wire surface). ADR-0017's "cause is `Storage`-only" invariant
 * is preserved by construction: nothing leaks past the boundary.
 */
export declare const prodRedactCause: (_cause: unknown) => Record<string, unknown>;
/**
 * Env-indexed adapter selecting {@link devRedactCause} /
 * {@link prodRedactCause} from the resolved {@link RuntimeMode}. The
 * selection is the categorical bind of `Reader RuntimeMode (Layer
 * ErrorRedaction)` lifted through `Layer.unwrap`. ADR-0042 / ADR-0043
 * are the write-ups.
 */
export declare const ErrorRedactionLive: Layer.Layer<ErrorRedaction, never, RuntimeMode>;
//# sourceMappingURL=ErrorRedactionLive.d.ts.map