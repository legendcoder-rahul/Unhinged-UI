import { Link } from 'react-router-dom';

const Navbar = ({ cartCount = 0 }) => {
  return (
    <nav className="navbar" id="main-navbar">
      <Link to="/" className="nav-logo">HungerRelief</Link>
      <div className="nav-center">
        <span className="nav-location">📍 Location</span>
        <div className="nav-search">
          <span>🔍</span>
          <input type="text" placeholder="Search..." id="search-input" />
        </div>
      </div>
      <div className="nav-right">
        <Link to="/cart" className="nav-cart" id="cart-link">
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        <button className="btn-login" id="login-btn">Login</button>
        <button className="btn-signup" id="signup-btn">Sign Up</button>
        <div className="nav-avatar" id="user-avatar"></div>
      </div>
    </nav>
  );
};

export default Navbar;
