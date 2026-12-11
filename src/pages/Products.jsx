
import { useState } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import './products.css';

function Products() {
  const [category, setCategory] = useState('All');

  // Filter products by selected category
  const filteredProducts = category === 'All'
    ? products
    : products.filter(item => item.category === category);

  // Add product to cart
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('herhiveCart')) || [];

    cart.push({ ...product, quantity: 1 });

    localStorage.setItem('herhiveCart', JSON.stringify(cart));
    alert('Product added to cart!');
  };

  // Add product to wishlist
  const addToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem('herhiveWishlist')) || [];

    const exists = wishlist.some(item => item.id === product.id);

    if (!exists) {
      wishlist.push(product);
      localStorage.setItem('herhiveWishlist', JSON.stringify(wishlist));
      alert('Product added to wishlist!');
    } else {
      alert('Product already exists in wishlist!');
    }
  };

  return (
    <section className="products-page">
      <div className="container">

        <div className="section-heading">
          <p>EXPLORE HERHIVE</p>
          <h2>Our Collection</h2>
          <p>Find something beautiful for yourself.</p>
        </div>

        <div className="category-filters">
          {['All', 'Bags', 'Shoes', 'Accessories', 'Beauty','Clothes'].map(item => (
            <button
              key={item}
              className={category === item ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filteredProducts.map(product => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>

              <div className="product-card">

                <div className="product-image">
                  {/* Open product details when image is clicked */}
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  <button
                    className="wishlist-btn"
                    onClick={() => addToWishlist(product)}
                    aria-label="Add to wishlist"
                  >
                    <i className="bi bi-heart"></i>
                  </button>
                </div>

                <div className="product-info">
                  <p>{product.category}</p>

                  <Link
                    to={`/product/${product.id}`}
                    className="product-title-link"
                  >
                    <h5>{product.name}</h5>
                  </Link>

                  <h6>₹{product.price}</h6>

                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    <i className="bi bi-bag-plus"></i> Add to Cart
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;
