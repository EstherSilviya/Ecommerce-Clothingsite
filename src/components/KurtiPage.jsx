import kurtis from "../data/kurtis";
import ProductCard from "./ProductCard";
import "./KurtiPage.css";

function KurtiPage({ cart, setCart }) {
  const addToCart = (kurti) => {
    setCart([...cart, kurti]); // ✅ ADD ITEM
  };

  return (
    <div className="kurti-container">
      <h1>Kurtis</h1>

      <div className="kurti-grid">
        {kurtis.map((kurti) => (
          <ProductCard
            key={kurti.id}
            shirt={kurti}   // reuse ProductCard as-is
            onAdd={() => addToCart(kurti)}
          />
        ))}
      </div>
    </div>
  );
}

export default KurtiPage;



