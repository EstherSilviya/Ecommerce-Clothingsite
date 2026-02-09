import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* SHOP CATEGORIES */}
        <div className="footer-col">
          <h4>SHOP CATEGORIES</h4>
          <ul>
            <li>T-Shirts</li>
            <li>Kurtis</li>
            <li>Jeans</li>
            <li>Dresses</li>
          </ul>
        </div>

        {/* ABOUT SIA FASHION */}
        <div className="footer-col">
          <h4>ABOUT SIA FASHION</h4>
          <ul>
            <li>About Us</li>
            <li>Our Collections</li>
            <li>Quality Promise</li>
            <li>Fashion Trends</li>
          </ul>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-col">
          <h4>CUSTOMER SUPPORT</h4>
          <ul>
            <li>Contact Us</li>
            <li>FAQs</li>
            <li>Order Tracking</li>
            <li>Shipping Policy</li>
            <li>Return & Refund Policy</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* CONNECT */}
        <div className="footer-col">
          <h4>CONNECT WITH US</h4>
          <p className="store-text">
            Follow SIA Fashion for new arrivals & offers
          </p>

          <div className="socials">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>Twitter</span>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <strong>SIA FASHION</strong>. All rights reserved.
        </p>
        <p>
          Quality fashion for everyday style ✨
        </p>
      </div>
    </footer>
  );
}

export default Footer;
