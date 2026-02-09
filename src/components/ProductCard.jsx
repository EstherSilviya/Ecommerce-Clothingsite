import "./ProductCard.css";

function ProductCard({ shirt, onAdd, onWishlist }) {
  const discount = Math.round(
    ((shirt.oldPrice - shirt.price) / shirt.oldPrice) * 100
  );

  return (
    <div className="product-card">
      <img src={shirt.image} alt={shirt.name} />

      <span className="offer-badge">{discount}% OFF</span>

      <h3>{shirt.name}</h3>

      <div className="price">
        <span className="new-price">₹{shirt.price}</span>
        <span className="old-price">₹{shirt.oldPrice}</span>
      </div>

      <div className="btn-row">
        <button className="wishlist-btn" onClick={onWishlist}>
          ❤️
        </button>

        <button className="add-btn" onClick={onAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
