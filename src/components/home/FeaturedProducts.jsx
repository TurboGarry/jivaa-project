import { useState } from "react";
import { products } from "../../data/mockData";
import { useCart } from "../../context/CartContext";
const money = (n) => `₹${n.toLocaleString("en-IN")}`;
export default function FeaturedProducts() {
  const [filter, setFilter] = useState("all");
  const { items, add, remove } = useCart();
  const visible = products.filter(
    (p) => filter === "all" || p.category === filter,
  );
  return (
    <section className="container-jivaa section-jivaa" id="featured-products">
      <p className="text-xs font-bold uppercase tracking-widest text-teal">
        Handpicked essentials
      </p>
      <h2 className="mt-2 font-heading text-3xl font-bold">
        Featured Products
      </h2>
      <p className="mt-2 text-slate-600">
        Illustrative items and prices until inventory is connected.
      </p>
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter products"
      >
        {[
          ["all", "All Products"],
          ["baby", "Baby Care"],
          ["adult", "Adult Care"],
        ].map(([value, label]) => (
          <button
            key={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`rounded-full px-5 py-2 text-sm font-semibold ${filter === value ? "bg-teal text-white" : "bg-white text-teal"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((p) => (
          <article key={p.id} className="card-jivaa flex flex-col p-3 md:p-5">
            <div
              className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl text-[0px] ${p.category === "baby" ? "bg-[#F0EAFB]" : "bg-[#E4F4ED]"}`}
              aria-hidden="true"
            >
              {p.emoji}
              {p.image && <img src={p.image} alt={p.name} className="h-full w-full object-contain" />}
            </div>
            <h3 className="mt-3 font-heading text-sm font-semibold md:text-base">
              {p.name}
            </h3>
            <p className="text-xs text-slate-500">{p.variant}</p>
            <div className="mt-auto pt-3">
              <span className="font-bold text-teal">{money(p.price)}</span>
              {p.compareAt && (
                <span className="ml-2 text-xs text-slate-400 line-through">
                  {money(p.compareAt)}
                </span>
              )}
            </div>
            {items[p.id] ? (
              <div className="mt-3 flex items-center justify-between">
                <button
                  className="btn-outline px-3"
                  aria-label={`Remove one ${p.name}`}
                  onClick={() => remove(p.id)}
                >
                  −
                </button>
                <span aria-live="polite">{items[p.id]}</span>
                <button
                  className="btn-outline px-3"
                  aria-label={`Add one ${p.name}`}
                  onClick={() => add(p.id)}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                className="btn-primary mt-3 w-full px-2 text-xs md:text-sm"
                onClick={() => add(p.id)}
              >
                Add to Cart
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
