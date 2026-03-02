import { useCart } from "../context/CartContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const Payment = () => {
  const { cartItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const address = location.state;

  const [payment, setPayment] = useState("cod");
  const [upiId, setUpiId] = useState("");

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity || 1),
    0
  );

  const handleOrder = () => {
    // Credit Card
    if (payment === "upi") {
  navigate("/upi-payment", {
    state: { totalAmount, address }
  });
  return;
}

 if (payment === "credit") {
      navigate("/credit-card", {
        state: { totalAmount, address }
      });
      return;
    }

    // Debit Card
    if (payment === "debit") {
      navigate("/debit-card", {
        state: { totalAmount, address }
      });
      return;
    }

    // Net Banking
    if (payment === "netbanking") {
      navigate("/net-banking", {
        state: { totalAmount, address }
      });
      return;
    }

    // UPI
    if (payment === "upi") {
      if (!upiId.trim()) {
        alert("Please enter UPI ID");
        return;
      }

      navigate("/order-success");
      return;
    }

    // COD / Wallet / EMI
    navigate("/order-success");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "black",
      }}
    >
      <div
        style={{
          width: "540px",
          padding: "40px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          border: "1px solid gold",
          boxShadow: "0 0 25px rgba(255,215,0,0.5)",
          color: "gold",
          textAlign: "center",
        }}
      >
        <h2>💳 Payment</h2>

        <h3>Total Amount: ₹{totalAmount.toFixed(2)}</h3>

        <h4 style={{ marginTop: "20px" }}>📍 Deliver To:</h4>
        <p style={{ lineHeight: "1.6", marginBottom: "25px" }}>
          {address?.name}, {address?.building}, {address?.area} <br />
          {address?.city}, {address?.state} - {address?.pincode}
        </p>

        <h4>💰 Select Payment Method</h4>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "20px",
            textAlign: "left",
            fontSize: "16px",
          }}
        >
          {[
            { value: "cod", label: "💵 Cash on Delivery" },
            { value: "credit", label: "💳 Credit Card" },
            { value: "debit", label: "🏦 Debit Card" },
            { value: "upi", label: "📱 UPI (Google Pay / PhonePe / Paytm)" },
            { value: "netbanking", label: "🌐 Net Banking" },
            { value: "wallet", label: "👛 Wallet" },
            { value: "emi", label: "🗓 EMI Option" },
          ].map((method) => (
            <label key={method.value} style={{ cursor: "pointer" }}>
              <input
                type="radio"
                value={method.value}
                checked={payment === method.value}
                onChange={(e) => setPayment(e.target.value)}
              />{" "}
              {method.label}
            </label>
          ))}
        </div>

        {payment === "upi" && (
          <div style={{ marginTop: "20px", textAlign: "left" }}>
            
          </div>
        )}

        <button
          onClick={handleOrder}
          style={{
            marginTop: "30px",
            padding: "14px",
            width: "100%",
            background: "gold",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow =
              "0 6px 20px rgba(255,215,0,0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "none";
          }}
        >
          🚀 Place Order
        </button>
      </div>
    </div>
  );
};

export default Payment;