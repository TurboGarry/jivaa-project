export function buildMockOrder({ payload, userId, now = new Date() }) {
  return { ...payload, id: `JIV-${Math.floor(1000 + Math.random() * 8999)}`, userId, date: now.toISOString().slice(0, 10), payment: "Simulated", delivery: "Order received", status: "PLACED" };
}
