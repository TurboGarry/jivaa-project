import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { demoOrders } from "../data/dashboardData";
import useAuth from "../hooks/useAuth";

const OrderContext = createContext(null);
function initialOrders() { return demoOrders; }

export function OrderProvider({ children }) {
  const { user } = useAuth(); const [orders, setOrders] = useState(initialOrders);
  const createOrder = useCallback((payload) => { const order = { ...payload, id: `JIV-${Math.floor(1000 + Math.random() * 8999)}`, userId: user?.id, date: new Date().toISOString().slice(0, 10), payment: "Simulated", delivery: "Order received", status: "PLACED" }; setOrders((current) => [order, ...current]); return order; }, [user?.id]);
  const getOrders = useCallback((userId = user?.id) => orders.filter((order) => !order.userId || order.userId === userId || userId === "demo-client"), [orders, user?.id]);
  const updateOrder = useCallback((id, changes) => setOrders((current) => current.map((order) => order.id === id ? { ...order, ...changes } : order)), []);
  const value = useMemo(() => ({ orders, getOrders, createOrder, updateOrder }), [orders, getOrders, createOrder, updateOrder]);
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
export function useOrders() { const context = useContext(OrderContext); if (!context) throw new Error("useOrders must be used inside OrderProvider"); return context; }
