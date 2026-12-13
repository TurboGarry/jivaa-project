import test from "node:test";
import assert from "node:assert/strict";
import { buildMockOrder } from "../src/utils/orderWorkflow.js";

test("mock order creation preserves cart payload and starts safely", () => {
  const order = buildMockOrder({ payload: { products: "Diapers × 2", items: [{ productId: "b1", quantity: 2 }], total: "₹998" }, userId: "client-1", now: new Date("2026-11-22T00:00:00Z") });
  assert.match(order.id, /^JIV-\d{4}$/);
  assert.equal(order.userId, "client-1");
  assert.equal(order.date, "2026-11-22");
  assert.equal(order.status, "PLACED");
  assert.equal(order.payment, "Simulated");
  assert.deepEqual(order.items, [{ productId: "b1", quantity: 2 }]);
});
