import ProductCard from "./ProductCard";
export default function ProductGrid({ products }) {
  if (!products.length) return <div className="card-jivaa mt-8 p-10 text-center"><p className="font-heading text-xl font-semibold">No essentials found</p><p className="mt-2 text-slate-600">Try clearing a filter or searching for another product.</p></div>;
  return <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
