import "./OrdersPage.css";

function OrdersPage({ orders, setPage }) {
  return (
    <div className="orders-container">
      <h2 className="orders-title">📦 My Orders</h2>

      {orders.length === 0 ? (
        <p className="no-orders">No orders placed yet</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            {/* HEADER */}
            <div className="order-header">
              <div>
                <p className="order-date">
                  Order Date: {order.date}
                </p>
                <span className={`status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <p className="order-total">₹{order.total}</p>
            </div>

            <hr />

            {/* ITEMS */}
            <div className="order-items">
              {order.items.map((item, index) => (
                <div className="order-item" key={index}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <p className="item-name">{item.name}</p>
                    <p className="item-qty">
                      Qty: {item.qty} × ₹{item.price}
                    </p>
                  </div>

                  <p className="item-price">
                    ₹{item.qty * item.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <button className="back-btn" onClick={() => setPage("home")}>
        ← Back to Home
      </button>
    </div>
  );
}

export default OrdersPage;
