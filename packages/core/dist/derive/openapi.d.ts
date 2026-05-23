import type { Schema } from "effect";
/**
 * Pure functor `Schema → OpenAPISchema 3.1`.
 *
 * Coverage: scalar leaves (`String` / `Number` / `Boolean` /
 * `Literal`), `Arrays`, `Objects` with required-field detection, and
 * `Union` of string `Literal`s lifted to JSON Schema's `enum`. The
 * Hono router that consumes this lives under
 * `apps/default/src/server/http/`.
 */
export type OpenAPISchemaObject = {
    readonly type?: string;
    readonly format?: string;
    readonly items?: OpenAPISchemaObject;
    readonly properties?: Readonly<Record<string, OpenAPISchemaObject>>;
    readonly required?: readonly string[];
    readonly enum?: readonly string[];
    readonly $ref?: string;
    readonly description?: string;
};
export type DeriveOpenAPIOptions = {
    /** Component schema name when the schema is an Objects or named enum. */
    readonly name?: string;
    /** Optional registry; encountered named schemas register here for $ref deduplication. */
    readonly registry?: Map<string, OpenAPISchemaObject>;
};
/**
 * Top-level entry point. Lift an Effect `Schema.Codec` to an
 * OpenAPI 3.1 schema object. Caller supplies `name` for any schema
 * that should register in a `components.schemas` block, and
 * optionally a `registry` to share the registration across nested
 * calls.
 */
export declare const schemaToOpenAPISchema: (schema: Schema.Top, options?: DeriveOpenAPIOptions) => OpenAPISchemaObject;
//# sourceMappingURL=openapi.d.ts.map