import React, { useState } from "react";
import CartItems from "../components/CartItems";
import CheckoutForm from "../components/CheckoutForm";
import { useCart } from "../context/CartContext";
import "./CartPage.css";

const CartPage = () => {
  const { cartItems } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderedItems, setOrderedItems] = useState([]);

  // Calculate total price (for summary)
  const totalAmount = orderedItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (orderPlaced) {
    return (
      <div className="order-success">
        <h2>🎉 Thank you for your order!</h2>
        <p>Your order has been placed successfully.</p>
        <h3>🧾 Order Summary:</h3>
        <div className="order-summary-list">
          {orderedItems.map((item, index) => (
            <div className="summary-item" key={index}>
              <img src={item.image} alt={item.name} className="summary-image" />
              <div className="summary-details">
                <h4>{item.name}</h4>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Total: ₹{item.price * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Display final total */}
        <div className="order-total">
          <h3>Grand Total: ₹{totalAmount}</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <CartItems />
          <CheckoutForm
            setOrderPlaced={setOrderPlaced}
            setOrderedItems={setOrderedItems}
          />
        </>
      )}
    </div>
  );
};

export default CartPage;
