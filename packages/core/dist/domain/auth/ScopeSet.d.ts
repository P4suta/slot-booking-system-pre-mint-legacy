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
export declare const StaffScopeSchema: Schema.Literals<readonly ["operate_queue"]>;
export type StaffScope = Schema.Schema.Type<typeof StaffScopeSchema>;
/**
 * Stable order over `StaffScope`. Decoded as a tuple so iteration is
 * deterministic — `toScopes` walks this order.
 */
export declare const ALL_SCOPES: readonly ["operate_queue"];
/**
 * Bounded join-semilattice over `StaffScope`. The internal
 * representation is a `ReadonlySet<StaffScope>`; capability composition
 * is set union, scope containment is `Set.has` (O(1) either way).
 *
 * Lattice laws:
 *   - associative / commutative / idempotent under {@link merge}
 *   - {@link empty} is the identity for merge (⊥ ∪ x = x)
 *   - {@link full} is the absorbing element under intersection
 *
 * The internal representation is a plain `ReadonlySet<StaffScope>` —
 * correct, simple, and import-free.
 */
declare const ScopeSetBrand: unique symbol;
export type ScopeSet = ReadonlySet<StaffScope> & {
    readonly [ScopeSetBrand]: never;
};
/** Bottom element ⊥. No scopes granted. */
export declare const empty: () => ScopeSet;
/** Top element ⊤. Every scope granted. */
export declare const full: () => ScopeSet;
/** Materialise a singleton scope set. */
export declare const singleton: (s: StaffScope) => ScopeSet;
/** Lift a wire-shape `NonEmptyArray<StaffScope>` (or any array) into the lattice. */
export declare const fromScopes: (scopes: readonly StaffScope[]) => ScopeSet;
/** Project the lattice element back to its canonical-order scope array. */
export declare const toScopes: (set: ScopeSet) => readonly StaffScope[];
/** Join (set union) — the semilattice's only binary operation. */
export declare const merge: (a: ScopeSet, b: ScopeSet) => ScopeSet;
/** Containment query. */
export declare const hasScope: (set: ScopeSet, s: StaffScope) => boolean;
/** Structural equality. */
export declare const equals: (a: ScopeSet, b: ScopeSet) => boolean;
export {};
//# sourceMappingURL=ScopeSet.d.ts.map