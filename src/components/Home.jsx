import "./Home.css";
import bannerImg from "../assets/banner.png";

import tshirt1 from "../assets/tshirt11.jpg";
import tshirt2 from "../assets/tshirt12.jpg";
import tshirt3 from "../assets/tshirt15.jpg";
import saleBanner from "../assets/sale-banner.png";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to DressStore 👕</h1>
      <p>Best deals on trendy T-Shirts</p>

      {/* TOP BANNER */}
      <img className="banner" src={bannerImg} alt="Banner" />

      {/* 🔴 MINI INFO BOXES */}
      <div className="info-boxes">
        <div className="info-box">
          <h3>Premium Quality</h3>
          <p>High-quality fabrics crafted for comfort and durability.</p>
        </div>

        <div className="info-box">
          <h3>Latest Fashion</h3>
          <p>Trendy designs updated regularly for modern style.</p>
        </div>

        <div className="info-box">
          <h3>Best Offers</h3>
          <p>Exclusive discounts and deals on all collections.</p>
        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <h2 className="section-title">Featured T-Shirts</h2>

      <div className="featured">
        <div className="product-card">
          <img src={tshirt1} alt="Tshirt" />
          <h3>Printed T-Shirt</h3>
          <span className="offer-badge">20% OFF</span>
        </div>

        <div className="product-card">
          <img src={tshirt2} alt="Tshirt" />
          <h3>Casual T-Shirt</h3>
          <span className="offer-badge">15% OFF</span>
        </div>

        <div className="product-card">
          <img src={tshirt3} alt="Tshirt" />
          <h3>Oversized T-Shirt</h3>
          <span className="offer-badge">25% OFF</span>
        </div>
      </div>

      {/* SECOND BANNER */}
      <div
        className="cta-section"
        style={{ backgroundImage: `url(${saleBanner})` }}
      />

      {/* 🔥 BRAND OFFERS STRIP */}
      <h2 className="section-title">Top Brand Deals</h2>

      <div className="brand-strip">
        <div className="brand-card">
          <img src={tshirt1} alt="Brand Deal" />
          <p className="brand-offer">MIN. 20% OFF</p>
        </div>

        <div className="brand-card">
          <img src={tshirt2} alt="Brand Deal" />
          <p className="brand-offer">MIN. 30% OFF</p>
        </div>

        <div className="brand-card">
          <img src={tshirt3} alt="Brand Deal" />
          <p className="brand-offer">FLAT 40% OFF</p>
        </div>

        <div className="brand-card">
          <img src={tshirt1} alt="Brand Deal" />
          <p className="brand-offer">UP TO 40% OFF</p>
        </div>

        <div className="brand-card">
          <img src={tshirt2} alt="Brand Deal" />
          <p className="brand-offer">FLAT 50% OFF</p>
        </div>

        {/* ✅ NEW CARD ADDED (NO EMPTY SPACE) */}
        <div className="brand-card">
          <img src={tshirt3} alt="Brand Deal" />
          <p className="brand-offer">UP TO 60% OFF</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
