import { json, paymentOptions, type NetlifyEvent } from "../lib/payments";

/** Tells the booking page which payment methods are switched on. Contains no secrets. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "GET") return json(405, { message: "Method not allowed" });
  return json(200, paymentOptions());
};
