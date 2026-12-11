
function Footer() {
  return (
    <footer className="herhive-footer">

      <div className="container">

        {/* Footer Logo */}
        <div className="footer-logo">
          <span>❧</span> HerHive
        </div>

        <p className="footer-tagline">
          YOUR STYLE. YOUR STORY.
        </p>

        <p className="footer-description">
          Discover timeless fashion, beautiful accessories
          and everyday essentials made for you.
        </p>

        {/* Footer Links */}
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Social Media Icons */}
        <div className="footer-social">
          <a href="https://www.instagram.com/" aria-label="Instagram">
            <i className="bi bi-instagram"></i>
          </a>

          <a href="https://www.facebook.com/" aria-label="Facebook">
            <i className="bi bi-facebook"></i>
          </a>

          <a href="https://www.pinterest.com/" aria-label="Pinterest">
            <i className="bi bi-pinterest"></i>
          </a>
        </div>

        <div className="footer-line"></div>

        {/* Copyright */}
        <p className="copyright">
          © 2026 HERHIVE. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
