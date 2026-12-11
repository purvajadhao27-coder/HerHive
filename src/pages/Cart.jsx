
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getSavedItems,
  removeFromCart,
  updateCartQuantity
} from '../utils/shop';

function Cart() {
  const [cart, setCart] = useState(() =>
    getSavedItems('herhiveCart')
  );

  // Update the cart after any change
  const refreshCart = () => {
    setCart(getSavedItems('herhiveCart'));
  };

  // Change product quantity
  const changeQuantity = (id, quantity) => {
    if (quantity < 1) return;

    updateCartQuantity(id, quantity);
    refreshCart();
  };

  // Remove product from cart
  const deleteProduct = (id) => {
    removeFromCart(id);
    refreshCart();
  };

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <section className="container py-5 cart-page">

      <h2 className="mb-2">My Shopping Cart</h2>
      <p className="text-muted mb-4">
        Your favourite styles, all in one place.
      </p>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-bag" style={{ fontSize: '50px', color: '#642B3B' }}></i>
          <h4 className="mt-3">Your cart is empty</h4>
          <p>Let's find something beautiful for you.</p>

          <Link to="/products" className="cart-shop-btn">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div className="row align-items-center border-bottom py-3" key={item.id}>

              <div className="col-4 col-md-2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="img-fluid cart-product-image"
                />
              </div>

              <div className="col-8 col-md-4">
                <h5>{item.name}</h5>
                <p className="text-muted">{item.category}</p>
                <strong>₹{item.price}</strong>
              </div>

              <div className="col-7 col-md-3 mt-3 mt-md-0">
                <button
                  className="quantity-btn"
                  onClick={() => changeQuantity(
                    item.id, (item.quantity || 1) - 1
                  )}
                >
                  −
                </button>

                <span className="mx-3">{item.quantity || 1}</span>

                <button
                  className="quantity-btn"
                  onClick={() => changeQuantity(
                    item.id, (item.quantity || 1) + 1
                  )}
                >
                  +
                </button>
              </div>

              <div className="col-3 col-md-2 mt-3 mt-md-0">
                <strong>
                  ₹{item.price * (item.quantity || 1)}
                </strong>
              </div>

              <div className="col-2 col-md-1 text-end mt-3 mt-md-0">
                <button
                  className="remove-item-btn"
                  onClick={() => deleteProduct(item.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>

            </div>
          ))}

          <div className="text-end mt-4">
            <h4>Total: ₹{total}</h4>

            <Link to="/products" className="continue-link">
              Continue Shopping
            </Link>

            <Link to="/checkout" className="cart-checkout-btn">
              PROCEED TO CHECKOUT
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
