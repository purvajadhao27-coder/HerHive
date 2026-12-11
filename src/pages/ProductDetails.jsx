import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import products from '../data/products';
import './product-details.css';

function ProductDetails() {
  const { id } = useParams();

  // Find the selected product
  const product = products.find(
    item => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  // Add selected product and quantity to cart
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('herhiveCart')) || [];

    const existingProduct = cart.find(
      item => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity =
        (existingProduct.quantity || 1) + quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem('herhiveCart', JSON.stringify(cart));
    alert('Product added to cart!');
  };

  // Add product to wishlist
  const addToWishlist = () => {
    const wishlist =
      JSON.parse(localStorage.getItem('herhiveWishlist')) || [];

    const exists = wishlist.some(
      item => item.id === product.id
    );

    if (!exists) {
      wishlist.push(product);
      localStorage.setItem('herhiveWishlist', JSON.stringify(wishlist));
      alert('Added to wishlist!');
    } else {
      alert('Product already in wishlist!');
    }
  };

  // Show message if product does not exist
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Shop</Link>
      </div>
    );
  }

  return (
    <section className="product-details-page">
      <div className="container">

        <Link to="/products" className="back-to-shop">
          <i className="bi bi-arrow-left"></i> Back to Shop
        </Link>

        <div className="row g-5 align-items-center">

          {/* Product Image */}
          <div className="col-md-6">
            <div className="details-image">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          {/* Product Information */}
          <div className="col-md-6">
            <div className="details-info">

              <p className="details-category">
                {product.category}
              </p>

              <h1>{product.name}</h1>

              <h3 className="details-price">
                ₹{product.price}
              </h3>

              <p className="details-description">
                Discover timeless style with this beautiful
                {` ${product.name.toLowerCase()}`}.
                A lovely addition to your everyday collection.
              </p>

              <div className="quantity-section">
                <label>Quantity</label>

                <div className="quantity-control">
                  <button
                    onClick={() =>
                      setQuantity(Math.max(1, quantity - 1))
                    }
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="details-buttons">
                <button
                  className="details-cart-btn"
                  onClick={addToCart}
                >
                  <i className="bi bi-bag-plus"></i>
                  ADD TO CART
                </button>

                <button
                  className="details-wishlist-btn"
                  onClick={addToWishlist}
                  aria-label="Add to wishlist"
                >
                  <i className="bi bi-heart"></i>
                </button>
              </div>

              <div className="details-benefits">
                <p>
                  <i className="bi bi-truck"></i>
                  Free shipping on orders above ₹999
                </p>
                <p>
                  <i className="bi bi-shield-check"></i>
                  Secure checkout
                </p>
                <p>
                  <i className="bi bi-gem"></i>
                  Curated HerHive collection
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
