import dresses from "../data/dresses";
import ProductCard from "./ProductCard";
import "./DressPage.css";

function DressPage({ cart, setCart }) {
  const addToCart = (dress) => {
    setCart([...cart, dress]);
  };

  return (
    <div className="dress-container">
      <h1>Dresses</h1>

      <div className="dress-grid">
        {dresses.map((dress) => (
          <ProductCard
            key={dress.id}
            shirt={dress}   // reuse ProductCard
            onAdd={() => addToCart(dress)}
          />
        ))}
      </div>
    </div>
  );
}

export default DressPage;
