import "./WishlistPage.css";

function WishlistPage({ wishlist, setWishlist, setCart, setPage }) {
  const removeItem = (index) => {
    const updated = [...wishlist];
    updated.splice(index, 1);
    setWishlist(updated);
  };

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-title">❤️ My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="empty-text">Your wishlist is empty</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item, index) => (
            <div className="wishlist-card" key={index}>
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="wishlist-img"
              />

              <h3>{item.name}</h3>

              <p className="wishlist-price">₹{item.price}</p>

              <div className="wishlist-actions">
                <button
                  className="wishlist-add"
                  onClick={() => setCart(c => [...c, item])}
                >
                  Add to Cart
                </button>

                <button
                  className="wishlist-remove"
                  onClick={() => removeItem(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="back-btn" onClick={() => setPage("home")}>
        ⬅ Back to Home
      </button>
    </div>
  );
}

export default WishlistPage;
