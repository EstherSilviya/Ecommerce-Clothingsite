function Navbar({ setPage, cart, wishlist }) {
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => setPage("home")}>
        👗 Sia Fashion
      </h2>

      <ul className="nav-links">
        <li onClick={() => setPage("home")}>Home</li>

        <li className="dropdown">
          Shop ▾
          <ul className="dropdown-menu">
            <li onClick={() => setPage("tshirts")}>T-Shirts</li>
            <li onClick={() => setPage("kurti")}>Kurtis</li>
            <li onClick={() => setPage("dress")}>Dresses</li>
            <li onClick={() => setPage("jeans")}>Jeans</li>
          </ul>
        </li>

        <li onClick={() => setPage("contact")}>Contact</li>
      </ul>

      <div className="nav-actions">
        <div onClick={() => setPage("wishlist")} className="nav-icon">
          ❤️ Wishlist ({wishlist.length})
        </div>

        <div onClick={() => setPage("cart")} className="nav-icon">
          🛒 Cart ({cart.length})
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
