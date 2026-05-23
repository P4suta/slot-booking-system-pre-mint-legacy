const sameLaneCounts = (a, b) => a.walkIn === b.walkIn && a.priority === b.priority && a.reservation === b.reservation;
const sameProjectionEntry = (a, b) => a.id === b.id &&
    a.seq === b.seq &&
    a.lane === b.lane &&
    a.displaySeq === b.displaySeq &&
    a.appointmentAt === b.appointmentAt &&
    a.state === b.state;
const arrayDelta = (prev, next) => {
    const prevById = new Map(prev.map((t) => [t.id, t]));
    const nextById = new Map(next.map((t) => [t.id, t]));
    const added = [];
    const removed = [];
    const updated = [];
    for (const t of next) {
        const prior = prevById.get(t.id);
        if (prior === undefined) {
            added.push(t);
        }
        else if (!sameProjectionEntry(prior, t)) {
            updated.push(t);
        }
    }
    for (const id of prevById.keys()) {
        if (!nextById.has(id))
            removed.push(id);
    }
    if (added.length === 0 && removed.length === 0 && updated.length === 0)
        return undefined;
    const out = {};
    if (added.length > 0)
        out.added = added;
    if (removed.length > 0)
        out.removed = removed;
    if (updated.length > 0)
        out.updated = updated;
    return out;
};
const applyArrayDelta = (prev, delta) => {
    const removed = new Set(delta.removed ?? []);
    const updatedById = new Map((delta.updated ?? []).map((t) => [t.id, t]));
    const merged = [];
    for (const t of prev) {
        if (removed.has(t.id))
            continue;
        merged.push(updatedById.get(t.id) ?? t);
    }
    for (const t of delta.added ?? [])
        merged.push(t);
    merged.sort((a, b) => a.displaySeq - b.displaySeq);
    return merged;
};
/**
 * Compute the minimal delta from `prev` to `next`. Returns the
 * delta envelope; if `prev` and `next` are byte-identical the
 * returned delta is the empty object `{}` (the caller can skip the
 * broadcast). The diff is per-field minimal: primitives only
 * appear when they changed; arrays only appear when they have at
 * least one add / remove / update.
 */
export const computeShopStateDelta = (prev, next) => {
    const out = {};
    if (prev.waitingCount !== next.waitingCount)
        out.waitingCount = next.waitingCount;
    if (prev.callableNowCount !== next.callableNowCount) {
        out.callableNowCount = next.callableNowCount;
    }
    if (!sameLaneCounts(prev.laneCounts, next.laneCounts))
        out.laneCounts = next.laneCounts;
    if (prev.nextReservationDeadline !== next.nextReservationDeadline) {
        out.nextReservationDeadline = next.nextReservationDeadline;
    }
    const callingDelta = arrayDelta(prev.calling, next.calling);
    if (callingDelta !== undefined)
        out.calling = callingDelta;
    const servingDelta = arrayDelta(prev.serving, next.serving);
    if (servingDelta !== undefined)
        out.serving = servingDelta;
    const pendingDelta = arrayDelta(prev.pendingNoShow, next.pendingNoShow);
    if (pendingDelta !== undefined)
        out.pendingNoShow = pendingDelta;
    const previewDelta = arrayDelta(prev.waitingPreview, next.waitingPreview);
    if (previewDelta !== undefined)
        out.waitingPreview = previewDelta;
    return out;
};
/**
 * Apply a delta to a snapshot. Returns a new ShopState with the
 * delta merged in. Idempotent: applying an empty delta returns a
 * structurally-equal snapshot. Used by the web client to advance
 * its local mirror, and by core property tests to pin
 * `applyDelta(prev, computeDelta(prev, next)) ≡ next`.
 */
export const applyShopStateDelta = (snap, delta) => ({
    v: 6,
    waitingCount: delta.waitingCount ?? snap.waitingCount,
    callableNowCount: delta.callableNowCount ?? snap.callableNowCount,
    laneCounts: delta.laneCounts ?? snap.laneCounts,
    nextReservationDeadline: delta.nextReservationDeadline === undefined
        ? snap.nextReservationDeadline
        : delta.nextReservationDeadline,
    calling: delta.calling === undefined ? snap.calling : applyArrayDelta(snap.calling, delta.calling),
    serving: delta.serving === undefined ? snap.serving : applyArrayDelta(snap.serving, delta.serving),
    pendingNoShow: delta.pendingNoShow === undefined
        ? snap.pendingNoShow
        : applyArrayDelta(snap.pendingNoShow, delta.pendingNoShow),
    waitingPreview: delta.waitingPreview === undefined
        ? snap.waitingPreview
        : applyArrayDelta(snap.waitingPreview, delta.waitingPreview),
});
/** Whether a delta carries any actual changes. */
export const isEmptyShopStateDelta = (d) => d.waitingCount === undefined &&
    d.callableNowCount === undefined &&
    d.laneCounts === undefined &&
    d.nextReservationDeadline === undefined &&
    d.calling === undefined &&
    d.serving === undefined &&
    d.pendingNoShow === undefined &&
    d.waitingPreview === undefined;
/* -------------------------------------------------------------------------- */
/* Staff frame helpers — mirror the anonymous variant's delta semantics.     */
/* PII fields participate in the structural equality so a kana correction    */
/* surfaces as an `updated` entry rather than a no-op.                        */
/* -------------------------------------------------------------------------- */
const sameStaffProjectionEntry = (a, b) => sameProjectionEntry(a, b) &&
    a.nameKana === b.nameKana &&
    a.phoneLast4 === b.phoneLast4 &&
    a.freeText === b.freeText;
const staffArrayDelta = (prev, next) => {
    const prevById = new Map(prev.map((t) => [t.id, t]));
    const nextById = new Map(next.map((t) => [t.id, t]));
    const added = [];
    const removed = [];
    const updated = [];
    for (const t of next) {
        const prior = prevById.get(t.id);
        if (prior === undefined) {
            added.push(t);
        }
        else if (!sameStaffProjectionEntry(prior, t)) {
            updated.push(t);
        }
    }
    for (const id of prevById.keys()) {
        if (!nextById.has(id))
            removed.push(id);
    }
    if (added.length === 0 && removed.length === 0 && updated.length === 0)
        return undefined;
    const out = {};
    if (added.length > 0)
        out.added = added;
    if (removed.length > 0)
        out.removed = removed;
    if (updated.length > 0)
        out.updated = updated;
    return out;
};
const applyStaffArrayDelta = (prev, delta) => {
    const removed = new Set(delta.removed ?? []);
    const updatedById = new Map((delta.updated ?? []).map((t) => [t.id, t]));
    const merged = [];
    for (const t of prev) {
        if (removed.has(t.id))
            continue;
        merged.push(updatedById.get(t.id) ?? t);
    }
    for (const t of delta.added ?? [])
        merged.push(t);
    merged.sort((a, b) => a.displaySeq - b.displaySeq);
    return merged;
};
export const computeStaffShopStateDelta = (prev, next) => {
    const out = {};
    if (prev.waitingCount !== next.waitingCount)
        out.waitingCount = next.waitingCount;
    if (prev.callableNowCount !== next.callableNowCount) {
        out.callableNowCount = next.callableNowCount;
    }
    if (!sameLaneCounts(prev.laneCounts, next.laneCounts))
        out.laneCounts = next.laneCounts;
    if (prev.nextReservationDeadline !== next.nextReservationDeadline) {
        out.nextReservationDeadline = next.nextReservationDeadline;
    }
    const callingDelta = staffArrayDelta(prev.calling, next.calling);
    if (callingDelta !== undefined)
        out.calling = callingDelta;
    const servingDelta = staffArrayDelta(prev.serving, next.serving);
    if (servingDelta !== undefined)
        out.serving = servingDelta;
    const pendingDelta = staffArrayDelta(prev.pendingNoShow, next.pendingNoShow);
    if (pendingDelta !== undefined)
        out.pendingNoShow = pendingDelta;
    const previewDelta = staffArrayDelta(prev.waitingPreview, next.waitingPreview);
    if (previewDelta !== undefined)
        out.waitingPreview = previewDelta;
    const terminalDelta = staffArrayDelta(prev.terminal, next.terminal);
    if (terminalDelta !== undefined)
        out.terminal = terminalDelta;
    return out;
};
export const applyStaffShopStateDelta = (snap, delta) => ({
    v: 6,
    waitingCount: delta.waitingCount ?? snap.waitingCount,
    callableNowCount: delta.callableNowCount ?? snap.callableNowCount,
    laneCounts: delta.laneCounts ?? snap.laneCounts,
    nextReservationDeadline: delta.nextReservationDeadline === undefined
        ? snap.nextReservationDeadline
        : delta.nextReservationDeadline,
    calling: delta.calling === undefined ? snap.calling : applyStaffArrayDelta(snap.calling, delta.calling),
    serving: delta.serving === undefined ? snap.serving : applyStaffArrayDelta(snap.serving, delta.serving),
    pendingNoShow: delta.pendingNoShow === undefined
        ? snap.pendingNoShow
        : applyStaffArrayDelta(snap.pendingNoShow, delta.pendingNoShow),
    waitingPreview: delta.waitingPreview === undefined
        ? snap.waitingPreview
        : applyStaffArrayDelta(snap.waitingPreview, delta.waitingPreview),
    terminal: delta.terminal === undefined
        ? snap.terminal
        : applyStaffArrayDelta(snap.terminal, delta.terminal),
});
export const isEmptyStaffShopStateDelta = (d) => d.waitingCount === undefined &&
    d.callableNowCount === undefined &&
    d.laneCounts === undefined &&
    d.nextReservationDeadline === undefined &&
    d.calling === undefined &&
    d.serving === undefined &&
    d.pendingNoShow === undefined &&
    d.waitingPreview === undefined &&
    d.terminal === undefined;
//# sourceMappingURL=shopState.js.map