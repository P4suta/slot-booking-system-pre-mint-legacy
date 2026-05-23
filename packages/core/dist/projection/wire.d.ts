import { type Ticket } from "../domain/queue/Ticket.js";
type EncodedActor = "customer" | "staff" | "system";
type EncodedLane = "walkIn" | "priority" | "reservation";
type EncodedTicketCommon = {
    readonly id: string;
    readonly seq: number;
    readonly lane: EncodedLane;
    readonly displaySeq: number;
    readonly nameKana: string;
    readonly phoneLast4: string;
    readonly freeText: string | null;
    readonly issuedAt: string;
    readonly appointmentAt: string | null;
    readonly checkedInAt: string | null;
};
export type EncodedWaitingTicket = EncodedTicketCommon & {
    readonly state: "Waiting";
};
export type EncodedCalledTicket = EncodedTicketCommon & {
    readonly state: "Called";
    readonly calledAt: string;
    readonly calledBy: EncodedActor;
};
export type EncodedPendingNoShowTicket = EncodedTicketCommon & {
    readonly state: "PendingNoShow";
    readonly calledAt: string;
    readonly calledBy: EncodedActor;
    readonly markedAt: string;
    readonly markedBy: EncodedActor;
};
export type EncodedServedTicket = EncodedTicketCommon & {
    readonly state: "Served";
    readonly calledAt: string;
    readonly calledBy: EncodedActor;
    readonly servedAt: string;
    readonly servedBy: EncodedActor;
};
export type EncodedNoShowTicket = EncodedTicketCommon & {
    readonly state: "NoShow";
    readonly calledAt: string;
    readonly calledBy: EncodedActor;
    readonly markedAt: string;
    readonly markedBy: EncodedActor;
};
export type EncodedCancelledTicket = EncodedTicketCommon & {
    readonly state: "Cancelled";
    readonly cancelledAt: string;
    readonly cancelledBy: EncodedActor;
    readonly reason: string;
};
export type EncodedTicket = EncodedWaitingTicket | EncodedCalledTicket | EncodedPendingNoShowTicket | EncodedServedTicket | EncodedNoShowTicket | EncodedCancelledTicket;
/**
 * Encode a decoded {@link Ticket} into its JSON-safe wire shape. The
 * server passes encoded tickets across the DO RPC + WebSocket
 * boundaries (structuredClone rejects `Temporal.Instant`, so the
 * decoded variant cannot cross).
 */
export declare const encodeTicket: (t: Ticket) => EncodedTicket;
export {};
//# sourceMappingURL=wire.d.ts.map