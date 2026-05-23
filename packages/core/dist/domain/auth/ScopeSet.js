import { Schema } from "effect";
/**
 * Permissioned action a staff member may issue while bearing the
 * capability. ADR-0055 fixes the scope universe at the single
 * `operate_queue` value — the staff command surface is the queue
 * dashboard (callNext / markServed / markNoShow / recall / cancel),
 * so a single bit suffices. The lattice machinery below stays
 * general so a future scope addition is one entry in
 * {@link ALL_SCOPES} and the bounded-semilattice laws hold unchanged.
 */
export const StaffScopeSchema = Schema.Literals(["operate_queue"]);
/**
 * Stable order over `StaffScope`. Decoded as a tuple so iteration is
 * deterministic — `toScopes` walks this order.
 */
export const ALL_SCOPES = ["operate_queue"];
const lift = (s) => s;
/** Bottom element ⊥. No scopes granted. */
export const empty = () => lift(new Set());
/** Top element ⊤. Every scope granted. */
export const full = () => lift(new Set(ALL_SCOPES));
/** Materialise a singleton scope set. */
export const singleton = (s) => lift(new Set([s]));
/** Lift a wire-shape `NonEmptyArray<StaffScope>` (or any array) into the lattice. */
export const fromScopes = (scopes) => lift(new Set(scopes));
/** Project the lattice element back to its canonical-order scope array. */
export const toScopes = (set) => ALL_SCOPES.filter((s) => set.has(s));
/** Join (set union) — the semilattice's only binary operation. */
export const merge = (a, b) => lift(new Set([...a, ...b]));
/** Containment query. */
export const hasScope = (set, s) => set.has(s);
/** Structural equality. */
export const equals = (a, b) => a.size === b.size && Array.from(a).every((s) => b.has(s));
//# sourceMappingURL=ScopeSet.js.map