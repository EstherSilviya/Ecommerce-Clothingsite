import { useState } from "react";
import tshirts from "../data/tshirts";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";
import "./ProductLayout.css";

function TshirtPage({ cart, setCart }) {

  const [filters, setFilters] = useState({
    price: [],
    discount: [],
    color: [],
    size: [],
    brand: []
  });

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const filteredTshirts = tshirts.filter(item => {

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
        products={tshirts}
        filters={filters}
        setFilters={setFilters}
      />

      <div className="product-section">
        <h1>T-Shirts</h1>

        <div className="product-grid">
          {filteredTshirts.map(item => (
            <ProductCard
              key={item.id}
              shirt={item}
              onAdd={() => addToCart(item)}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default TshirtPage;
