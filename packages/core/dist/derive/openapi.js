const stringLiteralValues = (ast) => {
    if (ast._tag !== "Union")
        return undefined;
    const out = [];
    const types = ast.types;
    for (const member of types) {
        if (member._tag !== "Literal")
            return undefined;
        const lit = member.literal;
        if (typeof lit !== "string")
            return undefined;
        out.push(lit);
    }
    return out.length > 0 ? out : undefined;
};
const isObjects = (ast) => ast._tag === "Objects";
const isArrays = (ast) => ast._tag === "Arrays";
const astToOpenAPI = (ast, registry, hint) => {
    switch (ast._tag) {
        case "String":
            return { type: "string" };
        case "Number":
            return { type: "number" };
        case "Boolean":
            return { type: "boolean" };
        case "Literal": {
            const lit = ast.literal;
            if (typeof lit === "string")
                return { type: "string", enum: [lit] };
            if (typeof lit === "number")
                return { type: "number" };
            if (typeof lit === "boolean")
                return { type: "boolean" };
            return {};
        }
        default:
            break;
    }
    const literals = stringLiteralValues(ast);
    if (literals !== undefined) {
        return { type: "string", enum: literals };
    }
    if (isArrays(ast)) {
        const rest = ast.rest[0];
        if (rest !== undefined) {
            return { type: "array", items: astToOpenAPI(rest, registry) };
        }
        return { type: "array" };
    }
    if (isObjects(ast)) {
        const properties = {};
        const required = [];
        for (const prop of ast.propertySignatures) {
            // `Schema.Struct` only takes string keys via the public surface;
            // symbol-keyed property signatures only appear when an internal
            // AST is hand-built. The `continue` arm is therefore unreachable
            // through the public API; the guard remains as a forward-compat
            // safety net for future Schema additions that admit symbols.
            /* v8 ignore next */
            if (typeof prop.name !== "string")
                continue;
            properties[prop.name] = astToOpenAPI(prop.type, registry);
            required.push(prop.name);
        }
        const out = {
            type: "object",
            properties,
            required,
        };
        if (hint !== undefined)
            registry.set(hint, out);
        return out;
    }
    return {};
};
/**
 * Top-level entry point. Lift an Effect `Schema.Codec` to an
 * OpenAPI 3.1 schema object. Caller supplies `name` for any schema
 * that should register in a `components.schemas` block, and
 * optionally a `registry` to share the registration across nested
 * calls.
 */
export const schemaToOpenAPISchema = (schema, options = {}) => {
    const registry = options.registry ?? new Map();
    return astToOpenAPI(schema.ast, registry, options.name);
};
//# sourceMappingURL=openapi.js.map