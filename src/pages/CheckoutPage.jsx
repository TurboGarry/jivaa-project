import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import useAuth from "../hooks/useAuth";
import { products } from "../data/mockData";

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const { createOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();
  const chosen = useMemo(() => products.filter((product) => items[product.id]), [items]);
  const subtotal = chosen.reduce((sum, product) => sum + product.price * items[product.id], 0);
  const [form, setForm] = useState({ name: user?.fullName || "", mobile: user?.mobile || "", address: "", city: "", postalCode: "", payment: "Cash on delivery" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (Object.values(form).some((value) => !value.trim())) { setError("Please complete every delivery field before placing the order."); return; }
    if (!/^\d{10}$/.test(form.mobile.replace(/\D/g, ""))) { setError("Enter a valid 10-digit mobile number."); return; }
    if (!/^\d{6}$/.test(form.postalCode)) { setError("Enter a valid 6-digit postal code."); return; }
    setSaving(true); setError("");
    const order = createOrder({ products: chosen.map((product) => `${product.name} × ${items[product.id]}`).join(", "), items: chosen.map((product) => ({ productId: product.id, quantity: items[product.id] })), total: `₹${subtotal.toLocaleString("en-IN")}`, deliveryAddress: form.address, city: form.city, postalCode: form.postalCode, paymentMethod: form.payment });
    clear(); navigate(`/dashboard/client/orders?placed=${order.id}`);
  };
  if (!chosen.length) return <main className="container-jivaa py-16"><h1 className="font-heading text-3xl font-bold text-teal">Checkout</h1><p className="mt-3 text-slate-600">Your cart is empty.</p><Link className="btn-primary mt-6 inline-flex" to="/shop">Browse products</Link></main>;
  return <main className="container-jivaa py-12"><div className="max-w-5xl"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">Simulated checkout</p><h1 className="mt-2 font-heading text-3xl font-bold text-teal">Confirm your order</h1><p className="mt-2 text-slate-600">This frontend demo does not process payments or send delivery data to a server.</p><div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.7fr]"><form onSubmit={submit} className="card-jivaa space-y-5 p-6"><div className="grid gap-5 sm:grid-cols-2">{[["name","Full name","text"],["mobile","Mobile number","tel"],["city","City","text"],["postalCode","Postal code","text"]].map(([name,label,type]) => <label key={name} className="text-sm font-semibold text-slate-700">{label}<input name={name} type={type} value={form[name]} onChange={update} className="input-jivaa mt-2 w-full" required /></label>)}</div><label className="block text-sm font-semibold text-slate-700">Delivery address<textarea name="address" value={form.address} onChange={update} className="input-jivaa mt-2 min-h-28 w-full" required /></label><label className="block text-sm font-semibold text-slate-700">Payment method<select name="payment" value={form.payment} onChange={update} className="input-jivaa mt-2 w-full"><option>Cash on delivery</option><option>Card (simulation only)</option></select></label>{error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}<button className="btn-primary w-full" disabled={saving}>{saving ? "Placing simulated order…" : "Place simulated order"}</button></form><aside className="rounded-card bg-[#F0EAFB] p-6"><h2 className="font-heading text-xl font-bold text-teal">Order summary</h2><div className="mt-5 space-y-3">{chosen.map((product) => <div className="flex justify-between gap-4 text-sm" key={product.id}><span>{product.name} × {items[product.id]}</span><span className="font-semibold">₹{(product.price * items[product.id]).toLocaleString("en-IN")}</span></div>)}</div><div className="mt-6 border-t border-white/70 pt-4 text-lg font-bold">Total <span className="float-right">₹{subtotal.toLocaleString("en-IN")}</span></div></aside></div></div></main>;
}
