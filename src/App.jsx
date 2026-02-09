import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductPage from "./components/ProductPage";
import CartPage from "./components/CartPage";
import ContactPage from "./components/ContactPage";
import UserProfile from "./components/UserProfile";
import OrdersPage from "./components/OrdersPage";
import PaymentSuccess from "./components/PaymentSuccess";
import WishlistPage from "./components/WishlistPage";
import Footer from "./components/Footer";

import tshirts from "./data/tshirts";
import kurtis from "./data/kurtis";
import dresses from "./data/dresses";
import jeans from "./data/jeans";

import "./index.css";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  return (
    <div>
      <Navbar
        setPage={setPage}
        cart={cart}
        wishlist={wishlist}
      />

      {page === "home" && <Home />}

      {page === "tshirts" && (
        <ProductPage
          products={tshirts}
          title="T-Shirts"
          cart={cart}
          setCart={setCart}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}

      {page === "kurti" && (
        <ProductPage
          products={kurtis}
          title="Kurtis"
          cart={cart}
          setCart={setCart}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}

      {page === "dress" && (
        <ProductPage
          products={dresses}
          title="Dresses"
          cart={cart}
          setCart={setCart}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}

      {page === "jeans" && (
        <ProductPage
          products={jeans}
          title="Jeans"
          cart={cart}
          setCart={setCart}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}

      {page === "wishlist" && (
        <WishlistPage
          wishlist={wishlist}
          setWishlist={setWishlist}
          setCart={setCart}
          setPage={setPage}
        />
      )}

      {page === "cart" && (
        <CartPage
          cart={cart}
          setCart={setCart}
          setOrders={setOrders}
          setPage={setPage}
        />
      )}

      {page === "success" && <PaymentSuccess setPage={setPage} />}
      {page === "profile" && <UserProfile setPage={setPage} />}
      {page === "orders" && <OrdersPage orders={orders} setPage={setPage} />}
      {page === "contact" && <ContactPage />}

      <Footer />
    </div>
  );
}

export default App;
