import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Orders = () => {
  const navigate = useNavigate();
  const [returnOrder, setReturnOrder] = useState(null);

  const orders = [
    {
      id: 1234,
      product: "Mens Cotton Jacket",
      price: "₹55.99",
      status: "Delivered ✅",
      address: "Hansika, 123 Vijaya Street, Andhra Pradesh - 521110",
    },
    {
      id: 5678,
      product: "Gold Bracelet",
      price: "₹695",
      status: "In Transit 🚚",
      address: "Hansika, 123 Vijaya Street, Andhra Pradesh - 521110",
    },
  ];

  const submitReturn = (e) => {
    e.preventDefault();
    alert("Return request submitted successfully!");
    setReturnOrder(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "650px",
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid gold",
          boxShadow: "0 0 20px rgba(255,215,0,0.5)",
          color: "gold",
        }}
      >
        <h2 style={{ textAlign: "center" }}>📦 My Orders</h2>

        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid gold",
              padding: "15px",
              marginTop: "20px",
              borderRadius: "10px",
            }}
          >
            <p><strong>Order ID:</strong> #{order.id}</p>
            <p><strong>Product:</strong> {order.product}</p>
            <p><strong>Price:</strong> {order.price}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Address:</strong> {order.address}</p>

            <button
              onClick={() => setReturnOrder(order)}
              style={{
                marginTop: "10px",
                padding: "8px 15px",
                background: "gold",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              🔄 Return Product
            </button>
          </div>
        ))}

        {/* RETURN FORM */}
        {returnOrder && (
          <form
            onSubmit={submitReturn}
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "1px solid gold",
              borderRadius: "10px",
            }}
          >
            <h3>Return Order #{returnOrder.id}</h3>

            <label>Reason for Return:</label>
            <select style={inputStyle} required>
              <option>Wrong Product</option>
              <option>Damaged Product</option>
              <option>Quality Issue</option>
              <option>Size Issue</option>
              <option>Other</option>
            </select>

            <label>Pickup Address:</label>
            <input
              defaultValue={returnOrder.address}
              style={inputStyle}
              required
            />

            <label>Refund Method:</label>
            <select style={inputStyle} required>
              <option>Original Payment Method</option>
              <option>Bank Transfer</option>
              <option>Wallet Refund</option>
            </select>

            <label>Additional Comments:</label>
            <textarea
              placeholder="Optional details..."
              style={{ ...inputStyle, height: "70px" }}
            />

            <button style={btnStyle}>Submit Return</button>
          </form>
        )}

        <button
          onClick={() => navigate("/profile")}
          style={{ ...btnStyle, marginTop: "20px" }}
        >
          🔙 Back to Profile
        </button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid gold",
  background: "rgba(0,0,0,0.6)",
  color: "gold",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "gold",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
};

export default Orders;