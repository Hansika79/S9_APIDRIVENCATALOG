import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty
  } = useCart();

  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity || 1),
    0
  );

  if (cartItems.length === 0)
    return <h3 className="empty-cart">Cart is empty</h3>;

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.map(item => (
        <div key={item.id} className="cart-card">

          <div className="cart-info">
            <h4>{item.title}</h4>
            <p>₹{item.price}</p>
          </div>

          <div className="qty-controls">
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          <button
            className="delete-btn"
            onClick={() => removeFromCart(item.id)}
          >
            🗑️
          </button>
        </div>
      ))}

      <div className="cart-footer">
        <h3 className="total">
          Total: ₹{totalAmount.toFixed(2)}
        </h3>

        <button
          className="checkout-btn"
          onClick={() => navigate("/address")}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;