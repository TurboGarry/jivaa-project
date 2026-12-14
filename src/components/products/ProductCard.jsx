import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const money = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function ProductCard({ product }) {
  const { items, add, remove } = useCart();
  const quantity = items[product.id] || 0;
  const isBaby = product.category === "baby";

  return (
    <article className="card-jivaa flex min-w-0 flex-col p-3 md:p-5">
      <Link
        to={`/shop/product/${product.id}`}
        className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl ${isBaby ? "bg-[#F0EAFB]" : "bg-[#E4F4ED]"}`}
        aria-label={`View ${product.name}`}
      >
        {product.image ? <img src={product.image} alt={product.name} className="h-full w-full object-contain" /> : <span className="text-6xl" aria-hidden="true">{product.emoji}</span>}
      </Link>
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <Link to={`/shop/product/${product.id}`} className="font-heading text-base font-semibold leading-tight hover:text-mint">{product.name}</Link>
          <p className="mt-1 text-xs text-slate-500">{product.variant}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold uppercase ${product.stock ? "bg-[#E4F4ED] text-teal" : "bg-slate-100 text-slate-500"}`}>
          {product.stock ? `${product.stock} left` : "Sold out"}
        </span>
      </div>
      <div className="mt-auto pt-4">
        <span className="font-bold text-teal">{money(product.price)}</span>
        {product.compareAt && <span className="ml-2 text-xs text-slate-400 line-through">{money(product.compareAt)}</span>}
      </div>
      {quantity ? (
        <div className="mt-3 flex items-center justify-between rounded-full border border-teal px-2 py-1">
          <button className="btn-outline min-h-8 px-3" aria-label={`Remove one ${product.name}`} onClick={() => remove(product.id)}>-</button>
          <span aria-live="polite">{quantity}</span>
          <button className="btn-outline min-h-8 px-3" aria-label={`Add one ${product.name}`} disabled={quantity >= product.stock} onClick={() => add(product.id)}>+</button>
        </div>
      ) : (
        <button className="btn-primary mt-3 w-full px-2 text-sm disabled:cursor-not-allowed disabled:bg-slate-300" disabled={!product.stock} onClick={() => add(product.id)}>
          {product.stock ? "Add to Cart" : "Out of Stock"}
        </button>
      )}
    </article>
  );
}
