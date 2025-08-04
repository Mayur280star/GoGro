
import React from "react";

const OrderSuccess = ({ userEmail }) => {
  return (
    <div className="order-success">
      <h2>Thank you for your order!</h2>
      <p>Your order has been placed successfully.</p>
      <p>A confirmation has been sent to {userEmail}</p>
    </div>
  );
};

export default OrderSuccess;
