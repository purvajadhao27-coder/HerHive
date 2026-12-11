
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./checkout.css";

function Checkout() {

  // Get cart products from localStorage
  const cart = JSON.parse(localStorage.getItem("herhiveCart")) || [];

  // Store customer information
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // Store selected payment method
  const [payment, setPayment] = useState("COD");

  // Calculate total amount from cart products
  const total = cart.reduce((sum, item) => {
    return sum + item.price * (item.quantity || 1);
  }, 0);

  // Update customer information
  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  // Place the order
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create order using customer and cart information
    const order = {
      customer: customer,
      products: cart,
      total: total,
      payment: payment,
      date: new Date().toISOString()
    };

    // Get previous orders
    const orders = JSON.parse(
      localStorage.getItem("herhiveOrders") || "[]"
    );

    // Add new order to the order list
    orders.push(order);

    // Save orders in localStorage
    localStorage.setItem("herhiveOrders", JSON.stringify(orders));

    // Clear cart after placing order
    localStorage.removeItem("herhiveCart");

    // Show confirmation
    alert("Your order has been placed successfully!");

    // Redirect to home page
    window.location.href = "/";
  };

  // Check whether cart is empty
  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <h2>Your cart is empty!</h2>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      {/* Checkout heading */}
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>

        {/* Customer information */}
        <div className="checkout-section">
          <h2>Delivery Details</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={customer.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={customer.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            required
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            value={customer.address}
            onChange={handleChange}
            required
          />
        </div>

        {/* Display cart products dynamically */}
        <div className="checkout-section">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="checkout-item">
              <span>{item.name} x {item.quantity || 1}</span>
              <span>
                ₹{item.price * (item.quantity || 1)}
              </span>
            </div>
          ))}

          <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
        </div>

        {/* Payment method selection */}
        <div className="checkout-section">
          <h2>Payment Method</h2>

          {["UPI", "Card", "COD"].map((method) => (
            <label key={method} className="payment-option">
              <input
                type="radio"
                name="payment"
                value={method}
                checked={payment === method}
                onChange={(e) => setPayment(e.target.value)}
              />
              {method === "COD" ? "Cash on Delivery" : method}
            </label>
          ))}
        </div>

        {/* Submit order */}
        <button type="submit" className="place-order-btn">
          Place Order
        </button>

      </form>
    </div>
  );
}

export default Checkout;
