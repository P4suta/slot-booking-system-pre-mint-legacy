import { codeOf } from "./Errors.js";
export const errorToI18nKey = (e) => `error.${e._tag}`;
export const errorToAuditEntry = (e, ctx) => {
    const base = {
        ts: ctx.now,
        actor: ctx.actor,
        outcome: "denied",
        errorTag: e._tag,
        errorCode: codeOf(e),
    };
    return ctx.traceId !== undefined ? { ...base, traceId: ctx.traceId } : base;
};
//# sourceMappingURL=derivations.js.map