import "./CartPage.css";

function CartPage({ cart, setCart, setOrders, setPage }) {

  // GROUP SAME ITEMS
  const groupedCart = cart.reduce((acc, item) => {
    const found = acc.find((p) => p.id === item.id);
    if (found) {
      found.qty += 1;
    } else {
      acc.push({ ...item, qty: 1 });
    }
    return acc;
  }, []);

  const total = groupedCart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  return (
    <div className="cart-page">
      <h1>🛒 Shopping Cart</h1>

      {groupedCart.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <div className="cart-layout">
          {/* LEFT SIDE */}
          <div className="cart-items">
            {groupedCart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                  <p>Qty: {item.qty}</p>
                  <p><b>Total:</b> ₹{item.price * item.qty}</p>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{groupedCart.length}</span>
            </div>

            <div className="summary-row">
              <span>Total Amount</span>
              <span>₹{total}</span>
            </div>

            <hr />

            <h4>Payment Method</h4>

            <label className="payment-option">
              <input type="radio" name="payment" defaultChecked />
              UPI
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" />
              Card
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" />
              Cash on Delivery
            </label>

            {/* ✅ UPDATED PAY BUTTON */}
            <button
              className="checkout-btn"
              onClick={() => {
                const newOrder = {
                  id: Date.now(),
                  items: groupedCart,
                  total,
                  date: new Date().toDateString(),
                  status: "Placed",
                };

                setOrders((prev) => [...prev, newOrder]); // SAVE ORDER
                setCart([]); // CLEAR CART
                setPage("success"); // GO TO SUCCESS PAGE
              }}
            >
              Pay ₹{total}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
