export function filterProducts(products, options = {}) {
  const { audience, subcategory, search, category, minPrice, maxPrice, inStock, sort } = options;
  const query = search?.trim().toLowerCase();
  const result = products.filter((product) => {
    if (audience && product.category !== audience) return false;
    if (subcategory && product.subcategory !== subcategory) return false;
    if (category && product.subcategory !== category) return false;
    if (query && !`${product.name} ${product.variant} ${product.subcategory}`.toLowerCase().includes(query)) return false;
    if (minPrice != null && product.price < Number(minPrice)) return false;
    if (maxPrice != null && product.price > Number(maxPrice)) return false;
    if (inStock && product.stock <= 0) return false;
    return true;
  });
  return [...result].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "stock") return b.stock - a.stock;
    return 0;
  });
}
