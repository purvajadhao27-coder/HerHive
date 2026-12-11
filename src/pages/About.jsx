
import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

function About() {
  return (
    <div className="about-page">

      {/* About page hero section */}
      <section className="about-hero">
        <p className="about-subtitle">WELCOME TO HERHIVE</p>
        <h1>Style is more than fashion.</h1>
        <p>
          It's confidence, individuality, and the freedom to express
          who you are.
        </p>
      </section>

      {/* Brand introduction section */}
      <section className="about-story">
        <div className="about-story-content">
          <span className="section-label">OUR STORY</span>
          <h2>Every woman deserves to feel beautiful.</h2>

          <p>
            HerHive is a fashion destination created for women who love
            expressing themselves through style.
          </p>

          <p>
            From elegant bags and beautiful shoes to fashionable
            clothing and accessories, we bring together collections
            that make everyday styling special.
          </p>

          <p>
            Our goal is to make fashion feel personal, effortless,
            and inspiring.
          </p>
        </div>

        {/* Brand image */}
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
            alt="Women enjoying fashion and shopping"
          />
        </div>
      </section>

      {/* Brand values section */}
      <section className="about-values">
        <span className="section-label">WHAT MAKES US SPECIAL</span>
        <h2>The HerHive Experience</h2>

        <div className="values-grid">

          {/* Value 1 */}
          <div className="value-card">
            <i className="bi bi-heart"></i>
            <h3>Made with Love</h3>
            <p>
              Collections selected with care and attention to style.
            </p>
          </div>

          {/* Value 2 */}
          <div className="value-card">
            <i className="bi bi-stars"></i>
            <h3>Timeless Style</h3>
            <p>
              Discover styles that help you express your personality.
            </p>
          </div>

          {/* Value 3 */}
          <div className="value-card">
            <i className="bi bi-bag-heart"></i>
            <h3>Easy Shopping</h3>
            <p>
              Enjoy a simple and convenient online shopping experience.
            </p>
          </div>

        </div>
      </section>

      {/* Final shopping call to action */}
      <section className="about-cta">
        <h2>Your Style. Your Story.</h2>
        <p>Discover something beautiful with HerHive.</p>
        <Link to="/products" className="about-shop-btn">
          Explore Collection
        </Link>
      </section>

    </div>
  );
}

export default About;
