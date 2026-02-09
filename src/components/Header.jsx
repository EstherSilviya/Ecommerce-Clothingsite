function Header({ cartCount }) {
  return (
    <div className="header">
      <h2 className="logo">MyAmazon</h2>

      <div className="cart">
        🛒 <span>{cartCount}</span>
      </div>
    </div>
  );
}

export default Header;
