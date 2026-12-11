
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getSavedItems,
  removeFromWishlist,
  addToCart
} from '../utils/shop';

function Wishlist() {
  const [wishlist, setWishlist] = useState(() =>
    getSavedItems('herhiveWishlist')
  );

  // Refresh wishlist after changes
  const refreshWishlist = () => {
    setWishlist(getSavedItems('herhiveWishlist'));
  };

  // Remove product from wishlist
  const deleteProduct = (id) => {
    removeFromWishlist(id);
    refreshWishlist();
  };

  // Move product from wishlist to cart
  const moveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    refreshWishlist();

    alert('Product moved to cart!');
  };

  return (
    <section className="container py-5 wishlist-page">

      <h2 className="mb-2">My Wishlist ♡</h2>
      <p className="text-muted mb-4">
        Your personally selected favourites.
      </p>

      {wishlist.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-heart" style={{ fontSize: '50px', color: '#642B3B' }}></i>
          <h4 className="mt-3">Your wishlist is empty</h4>
          <p>Save your favourite products here.</p>

          <Link to="/products" className="wishlist-shop-btn">
            EXPLORE PRODUCTS
          </Link>
        </div>
      ) : (
        <div className="row g-4">

          {wishlist.map(item => (
            <div className="col-6 col-md-4 col-lg-3" key={item.id}>

              <div className="wishlist-product-card">

                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                </Link>

                <div className="wishlist-product-info">
                  <p>{item.category}</p>
                  <h5>{item.name}</h5>
                  <h6>₹{item.price}</h6>

                  <button
                    className="wishlist-cart-btn"
                    onClick={() => moveToCart(item)}
                  >
                    <i className="bi bi-bag-plus"></i> Add to Cart
                  </button>

                  <button
                    className="wishlist-remove-btn"
                    onClick={() => deleteProduct(item.id)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>
      )}
    </section>
  );
}

export default Wishlist;
