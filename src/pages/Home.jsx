
import { Link } from 'react-router-dom';
import products from '../data/products';
import './home.css';

function Home() {

  // Homepage categories
  const categories = [
    { name: 'Bags', description: 'Carry your elegance' },
    { name: 'Shoes', description: 'Step into style' },
    { name: 'Accessories', description: 'Details that matter' },
    { name: 'Beauty', description: 'Your everyday glow' }
  ];

  // Show the first four products as featured products
  const featuredProducts = products.slice(0, 4);

  return (
    <main>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <p className="hero-label">THE HERHIVE COLLECTION</p>

          <h1>
            DISCOVER
            <br />
            YOUR STYLE
          </h1>

          <p className="hero-description">
            Elegance is an attitude.
            Find pieces that tell your story.
          </p>

          <Link to="/products" className="hero-btn">
            EXPLORE COLLECTION
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

      {/* Category Section */}
      <section className="home-category section-space">
        <div className="home-heading">
          <p>EXPLORE YOUR FAVOURITES</p>
          <h2>Shop by Category</h2>
          <span>Find something beautiful for every moment.</span>
        </div>

        <div className="container">
          <div className="row g-4">

            {categories.map((category) => {
              const product = products.find(
                item => item.category === category.name
              );

              return (
                <div className="col-6 col-lg-3" key={category.name}>
                  <Link
                    to="/products"
                    className="category-card"
                  >
                    <div className="category-image">
                      <img
                        src={product?.image}
                        alt={category.name}
                        loading="lazy"
                      />
                    </div>

                    <div className="category-info">
                      <h4>{category.name}</h4>
                      <p>{category.description}</p>
                      <span>SHOP NOW →</span>
                    </div>
                  </Link>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section section-space">
        <div className="home-heading">
          <p>HANDPICKED FOR YOU</p>
          <h2>Featured Collection</h2>
          <span>Discover our favourite picks.</span>
        </div>

        <div className="container">
          <div className="row g-4">

            {featuredProducts.map((product) => (
              <div className="col-6 col-md-3" key={product.id}>
                <div className="home-product-card">

                  <div className="home-product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="home-product-info">
                    <p>{product.category}</p>
                    <h5>{product.name}</h5>
                    <h6>₹{product.price}</h6>
                  </div>

                </div>
              </div>
            ))}

          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="collection-btn">
              VIEW ALL PRODUCTS
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="home-promo">
        <div>
          <p>A LITTLE SOMETHING FOR YOU</p>
          <h2>Style That Speaks.</h2>
          <span>Enjoy free shipping on orders above ₹999.</span>
          <br />
          <Link to="/products">SHOP THE COLLECTION →</Link>
        </div>
      </section>

      {/* Why Choose HerHive */}
      <section className="why-herhive section-space">
        <div className="home-heading">
          <p>THE HERHIVE PROMISE</p>
          <h2>Shopping Made Special</h2>
        </div>

        <div className="container">
          <div className="row g-4 text-center">

            <div className="col-6 col-md-4">
              <i className="bi bi-truck"></i>
              <h5>Free Shipping</h5>
              <p>On orders above ₹999.</p>
            </div>

            <div className="col-6 col-md-4">
              <i className="bi bi-gem"></i>
              <h5>Curated Collection</h5>
              <p>Beautiful picks for your style.</p>
            </div>

            <div className="col-12 col-md-4">
              <i className="bi bi-heart"></i>
              <h5>Made for You</h5>
              <p>Style that tells your story.</p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
