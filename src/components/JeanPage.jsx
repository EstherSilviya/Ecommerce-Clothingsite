import jeans from "../data/jeans";
import ProductCard from "./ProductCard";
import "./JeanPage.css";

function JeanPage({ cart, setCart }) {
  const addToCart = (jean) => {
    setCart([...cart, jean]);
  };

  return (
    <div className="jean-container">
      <h1>Jeans</h1>

      <div className="jean-grid">
        {jeans.map((jean) => (
          <ProductCard
            key={jean.id}
            shirt={jean}   // reuse ProductCard
            onAdd={() => addToCart(jean)}
          />
        ))}
      </div>
    </div>
  );
}

export default JeanPage;
