import { useState } from "react";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";
import "./ProductLayout.css";

function ProductPage({
  products,
  title,
  cart,
  setCart,
  wishlist,
  setWishlist
}) {
  const [filters, setFilters] = useState({
    price: [],
    discount: [],
    color: [],
    size: [],
    brand: []
  });

  const addToCart = (item) => {
    setCart(prev => [...prev, item]);
  };

  const addToWishlist = (item) => {
    setWishlist(prev => [...prev, item]);
  };

  const filteredProducts = products.filter(item => {
    const priceMatch =
      filters.price.length === 0 ||
      filters.price.some(p => item.price <= p);

    const discountMatch =
      filters.discount.length === 0 ||
      filters.discount.some(d => item.discount >= d);

    const colorMatch =
      filters.color.length === 0 ||
      filters.color.includes(item.color);

    const sizeMatch =
      filters.size.length === 0 ||
      item.sizes?.some(s => filters.size.includes(s));

    const brandMatch =
      filters.brand.length === 0 ||
      filters.brand.includes(item.brand);

    return priceMatch && discountMatch && colorMatch && sizeMatch && brandMatch;
  });

  return (
    <div className="product-layout">
      <FilterSidebar
        products={products}
        filters={filters}
        setFilters={setFilters}
      />

      <div className="product-section">
        <h1>{title}</h1>

        <div className="product-grid">
          {filteredProducts.map((item, index) => (
            <ProductCard
              key={index}
              shirt={item}
              onAdd={() => addToCart(item)}
              onWishlist={() => addToWishlist(item)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
