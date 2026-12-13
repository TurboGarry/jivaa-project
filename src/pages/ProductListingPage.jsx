import { useMemo } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import ProductFilters from "../components/products/ProductFilters";
import ProductGrid from "../components/products/ProductGrid";
import { categories, products } from "../data/mockData";
import { filterProducts } from "../utils/catalog";

const emptyFilters = { search: "", subcategory: "", maxPrice: "", inStock: false, sort: "" };

export default function ProductListingPage() {
  const { audience, subcategory } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = { ...emptyFilters, search: searchParams.get("search") || "", subcategory: subcategory || searchParams.get("category") || "", maxPrice: searchParams.get("maxPrice") || "", inStock: searchParams.get("stock") === "1", sort: searchParams.get("sort") || "" };
  const visible = useMemo(() => filterProducts(products, { ...filters, audience }), [filters.search, filters.subcategory, filters.maxPrice, filters.inStock, filters.sort, audience]);
  const title = audience ? `${audience === "baby" ? "Baby" : "Adult"} Care Essentials` : "Care Essentials";
  const selectedCategory = audience && subcategory ? categories[audience]?.find((item) => item.slug === subcategory) : null;
  const updateFilters = (next) => {
    const query = {};
    if (next.search) query.search = next.search;
    if (next.maxPrice) query.maxPrice = next.maxPrice;
    if (next.inStock) query.stock = "1";
    if (next.sort) query.sort = next.sort;
    if (audience && subcategory && next.subcategory !== subcategory) {
      navigate(`/shop/${audience}${next.subcategory ? `/${next.subcategory}` : ""}${Object.keys(query).length ? `?${new URLSearchParams(query)}` : ""}`);
    } else {
      if (next.subcategory && !subcategory) query.category = next.subcategory;
      setSearchParams(query);
    }
  };
  return <main className="container-jivaa section-jivaa min-h-[55vh]">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-teal">Thoughtfully selected for you</p><h1 className="mt-2 font-heading text-3xl font-bold md:text-4xl">{selectedCategory?.name || title}</h1><p className="mt-2 max-w-2xl text-slate-600">Everyday care essentials with clear pricing and helpful product details.</p></div><div className="flex gap-2 text-sm font-semibold">{[["baby", "Baby Care"], ["adult", "Adult Care"]].map(([key, label]) => <Link key={key} to={`/shop/${key}`} className={`rounded-full px-4 py-2 ${audience === key ? "bg-teal text-white" : "bg-[#F0EAFB] text-teal"}`}>{label}</Link>)}</div></div>
    <ProductFilters audience={audience} filters={filters} onChange={updateFilters} resultCount={visible.length} />
    <ProductGrid products={visible} />
  </main>;
}
