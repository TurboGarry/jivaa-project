import { products } from "../data/mockData";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
export default function CartPage() {
  const { items, add, remove, clear } = useCart();
  const { isAuthenticated } = useAuth();
  const chosen = products.filter((p) => items[p.id]);
  const subtotal = chosen.reduce((sum, p) => sum + p.price * items[p.id], 0);
  return (
    <main className="container-jivaa min-h-[50vh] py-14">
      <h1 className="font-heading text-3xl font-bold">Your Cart</h1>
      {chosen.length ? (
        <div className="mt-8 max-w-2xl space-y-4">
          {chosen.map((p) => (
            <div
              className="card-jivaa flex items-center justify-between gap-4 p-4"
              key={p.id}
            >
              <div>
                <h2 className="font-semibold">{p.name}</h2>
                <p className="text-sm text-slate-500">₹{p.price} each</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="btn-outline px-3"
                  onClick={() => remove(p.id)}
                  aria-label={`Remove ${p.name}`}
                >
                  −
                </button>
                <span>{items[p.id]}</span>
                <button
                  className="btn-outline px-3"
                  onClick={() => add(p.id)}
                  aria-label={`Add ${p.name}`}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <p className="text-right text-xl font-bold">
            Subtotal: ₹{subtotal.toLocaleString("en-IN")}
          </p>
          <p className="text-sm text-slate-500">
            Sample prices only. Checkout is a simulated frontend flow; no payment is processed.
          </p>
          <div className="flex flex-wrap gap-3"><button className="btn-outline" onClick={clear}>Clear Cart</button>{isAuthenticated ? <Link className="btn-primary" to="/checkout">Continue to Checkout</Link> : <Link className="btn-primary" to="/login" state={{ from: { pathname: "/checkout" } }}>Log in to Checkout</Link>}</div>
        </div>
      ) : (
        <p className="mt-6">
          Your cart is empty. Explore the featured products to add items.
        </p>
      )}
    </main>
  );
}
