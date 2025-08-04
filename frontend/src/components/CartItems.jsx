import React from 'react';
import { useCart } from '../context/CartContext';
import './CartItems.css';

const CartItems = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  return (
    <div className="cart-items">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(item => (
            <tr key={item.id}>
              <td>
                <div className="cart-item-info">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <span>{item.name}</span>
                </div>
              </td>
              <td>₹{item.price.toFixed(2)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={e => updateQuantity(item.id, parseInt(e.target.value))}
                  className="quantity-input"
                />
              </td>
              <td>₹{(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button onClick={() => removeFromCart(item.id)} className="remove-button">
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart-total">
        <h3>
          Total: ₹
          {cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
        </h3>
      </div>
    </div>
  );
};

export default CartItems;
