import { Layer } from "effect";
import { IdGenerator } from "../../application/ports/IdGenerator.js";
/**
 * Test adapter for `IdGenerator`. Each kind has its own counter so
 * fixtures can assert "the third ticket id is `tkt_…01v`" without
 * relying on cross-kind ordering. Reproducible under property tests.
 */
export declare const DeterministicIdGeneratorLive: Layer.Layer<IdGenerator, never, never>;
//# sourceMappingURL=DeterministicIdGeneratorLive.d.ts.map