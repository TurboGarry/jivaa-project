import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrderContext";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import DataTable from "../../components/dashboard/DataTable";
import SearchAndFilterBar from "../../components/dashboard/SearchAndFilterBar";
import Pagination from "../../components/dashboard/Pagination";
import StatusBadge from "../../components/care/StatusBadge";

export default function ClientOrdersPage() {
  const { add } = useCart(); const { getOrders } = useOrders(); const [params] = useSearchParams();
  const [search, setSearch] = useState(""); const [filter, setFilter] = useState("ALL"); const [page, setPage] = useState(1);
  const orders = getOrders(); const filtered = useMemo(() => orders.filter((order) => `${order.id} ${order.products}`.toLowerCase().includes(search.toLowerCase()) && (filter === "ALL" || (filter === "DELIVERED" ? order.delivery === "Delivered" : order.delivery !== "Delivered"))), [orders, search, filter]);
  const pages = Math.max(1, Math.ceil(filtered.length / 3)); const rows = filtered.slice((page - 1) * 3, page * 3);
  const reorder = (order) => (order.items || []).forEach(({ productId, quantity }) => { for (let index = 0; index < quantity; index += 1) add(productId); });
  const columns = [{ key: "id", label: "Order" }, { key: "products", label: "Products" }, { key: "date", label: "Date" }, { key: "total", label: "Total" }, { key: "payment", label: "Payment", render: (row) => <StatusBadge status={row.payment === "Paid" || row.payment === "Simulated" ? "VERIFIED" : "PENDING"} /> }, { key: "delivery", label: "Delivery", render: (row) => <span className="font-semibold text-teal">{row.delivery}</span> }, { key: "action", label: "", render: (row) => <button className="font-semibold text-teal underline" onClick={() => reorder(row)}>Reorder</button> }];
  return <DashboardLayout title="My Orders" description="Review demonstration orders and add previous items back to your cart.">{params.get("placed") && <p role="status" className="mb-5 rounded-xl bg-[#E4F4ED] p-4 text-sm font-semibold text-teal">Order {params.get("placed")} was created in the frontend demo.</p>}<SearchAndFilterBar value={search} onChange={(value) => { setSearch(value); setPage(1); }} placeholder="Search orders or products…" filter={filter} onFilterChange={(value) => { setFilter(value); setPage(1); }} filterOptions={[{ value: "DELIVERED", label: "Delivered" }, { value: "ACTIVE", label: "In progress" }]} /><div className="mt-6"><DataTable columns={columns} rows={rows} emptyTitle="No matching orders" emptyMessage="Try another order number or status filter." /><Pagination page={page} totalPages={pages} onChange={setPage} /></div><div className="mt-6 rounded-card bg-[#F0EAFB] p-5 text-sm text-slate-700">Prices and order statuses are demonstration data. <Link to="/shop" className="font-semibold text-teal underline">Continue shopping</Link>.</div></DashboardLayout>;
}
