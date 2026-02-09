import "./PaymentSuccess.css";

function PaymentSuccess({ setPage }) {
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);

  return (
    <div className="success-container">
      <div className="success-card">
        <h2>✅ Payment Successful</h2>
        <p>Your order has been placed successfully 🎉</p>

        <div className="delivery-info">
          <p><b>Expected Delivery:</b></p>
          <p>{deliveryDate.toDateString()}</p>
        </div>

        <button onClick={() => setPage("orders")} className="orders-btn">
          Go to My Orders
        </button>
      </div>
    </div>
  );
}

export default PaymentSuccess;
