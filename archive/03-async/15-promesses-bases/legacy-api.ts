// API « legacy » à base de callbacks Node-style (NE PAS MODIFIER).
// Convention Node : le dernier argument est un callback (erreur, résultat).

export type NodeCallback<R> = (err: Error | null, result?: R) => void;

export interface User {
  id: string;
  name: string;
}
export interface Order {
  id: string;
  userId: string;
}
export interface Invoice {
  orderId: string;
  amountCents: number;
}

const users: Record<string, User> = { u1: { id: "u1", name: "Ada" }, u2: { id: "u2", name: "Brian" } };
const orders: Order[] = [
  { id: "o1", userId: "u1" },
  { id: "o2", userId: "u1" },
  { id: "o3", userId: "u2" },
  { id: "o-broken", userId: "u2" },
];

export const calls = { getInvoice: 0, inFlight: 0, maxInFlight: 0 };

export function getUser(id: string, cb: NodeCallback<User>): void {
  setTimeout(() => {
    const u = users[id];
    if (u) cb(null, u);
    else cb(new Error(`Utilisateur introuvable : ${id}`));
  }, 5);
}

export function getOrders(userId: string, cb: NodeCallback<Order[]>): void {
  setTimeout(() => cb(null, orders.filter((o) => o.userId === userId)), 5);
}

export function getInvoice(orderId: string, cb: NodeCallback<Invoice>): void {
  calls.getInvoice++;
  calls.inFlight++;
  calls.maxInFlight = Math.max(calls.maxInFlight, calls.inFlight);
  setTimeout(() => {
    calls.inFlight--;
    if (orderId === "o-broken") cb(new Error("Facture corrompue"));
    else cb(null, { orderId, amountCents: orderId.length * 1000 });
  }, 20);
}
