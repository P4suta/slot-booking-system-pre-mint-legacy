import type { SchemaIssue } from "effect";
/**
 * Render an Effect Schema {@link SchemaIssue.Issue} (the error carried by
 * the `Failure` of `Schema.decodeUnknownResult`) as a single-line,
 * operator-facing reason string.
 *
 * Used by value-object smart constructors (`parsePhoneLast4`, `parseNameKana`,
 * …) to bridge schema decode failures into our `InvalidXxxError({ reason })`
 * hierarchy. The output is plain text, safe to embed in a log payload
 * (`toLogPayload`) or to return through a JSON error envelope.
 *
 * Implementation: Effect 4 ships a default `Formatter<string>` from
 * `SchemaIssue.makeFormatterDefault()` that walks the issue tree and
 * renders one line per leaf. We pick the deepest (last) line — the
 * concrete cause — because the banner just repeats the schema's
 * identifier and intermediate frames are mostly boilerplate. The
 * tree-prefix strip collapses both single- and multi-line outputs
 * into one expression.
 */
export declare const summarizeParse: (issue: SchemaIssue.Issue) => string;
/**
 * Walk a {@link SchemaIssue.Issue} tree and return the first
 * top-level property key whose decode failed, or `undefined` for a
 * root-level failure (e.g. wrong type for the entire body).
 *
 * The HTTP boundary uses this to dispatch a `Schema.Struct` decode
 * failure to a field-specific tag (`InvalidPhoneLast4`,
 * `InvalidNameKana`, …). The lookup is path[0]: nested failures
 * (e.g. inside a record field) carry the *struct* key, which is
 * the granularity the response envelope cares about.
 *
 * `Pointer` carries the property path explicitly. `Composite` /
 * `AnyOf` aggregate sibling failures — we recurse into each child
 * and stop at the first hit. `Filter` / `Encoding` wrap a single
 * inner issue (refinement / transformation failure); we descend
 * into `.issue`. Leaf variants (`InvalidType`, `InvalidValue`,
 * `MissingKey`, `UnexpectedKey`, `Forbidden`, `OneOf`) carry no
 * sub-path and yield `undefined`.
 */
export declare const firstFailedFieldKey: (issue: SchemaIssue.Issue) => string | undefined;
//# sourceMappingURL=fromParseError.d.ts.map