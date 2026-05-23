import { Temporal } from "@js-temporal/polyfill";
import { positionOf } from "./projection.js";
/** Identity of the EWMA monoid: zero observations, zero average. */
export const emptyMetric = {
    avgServingMs: 0,
    sampleCount: 0,
};
/** Default smoothing factor — ~28-update half-life. */
export const DEFAULT_EWMA_ALPHA = 0.1;
/**
 * Closed-form EWMA update. The first observation is taken verbatim
 * (no division-by-zero); subsequent observations smooth at `α`.
 *
 * Edge cases:
 *   - `α = 0` ⇒ identity (the metric never moves; first observation
 *     wins).
 *   - `α = 1` ⇒ last-write-wins.
 *   - `obs < 0` ⇒ rejected by the runtime (the IssueTicket /
 *     MarkServed boundary already enforces `Instant` monotonicity).
 */
export const updateMetric = (metric, observationMs, alpha = DEFAULT_EWMA_ALPHA) => {
    if (metric.sampleCount === 0) {
        return { avgServingMs: observationMs, sampleCount: 1 };
    }
    const blended = alpha * observationMs + (1 - alpha) * metric.avgServingMs;
    return { avgServingMs: blended, sampleCount: metric.sampleCount + 1 };
};
/**
 * Per-ticket ETA Instant. Walk-in tickets get
 * `now + position × avg`. Reservation tickets clamp at the booked
 * slot start so the displayed time never goes earlier than the
 * customer's appointment (the operator can still call ahead via
 * CallSpecific; the display reflects the contract, not the
 * scheduler).
 *
 * Returns `null` for unknown ticket ids and for non-Waiting tickets
 * (Called / Served / NoShow / Cancelled have no meaningful "wait
 * time remaining" in this scheme — the customer-facing page renders
 * state-specific copy instead).
 */
export const etaOf = (snap, ticketId, metric, now) => {
    const t = snap.tickets.get(ticketId);
    if (t === undefined)
        return null;
    if (t.state !== "Waiting")
        return null;
    // `positionOf` returns null only for non-Waiting / unknown tickets;
    // we already gated on Waiting + presence above, so the `?? 0`
    // fallback is unreachable in normal operation — the v8 coverage
    // tool reports the never-taken branch, which we acknowledge here.
    /* v8 ignore next */
    const position = positionOf(snap, ticketId) ?? 0;
    const computedMs = position * metric.avgServingMs;
    const computed = now.add({ milliseconds: Math.round(computedMs) });
    if (t.appointmentAt === null)
        return computed;
    return Temporal.Instant.compare(computed, t.appointmentAt) >= 0 ? computed : t.appointmentAt;
};
//# sourceMappingURL=eta.js.map