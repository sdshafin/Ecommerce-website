import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LogoMark,
  SearchIcon,
  CartIcon,
  UserIcon,
  MenuIcon,
  CloseIcon,
  LogoutIcon,
} from './Icons.jsx';

// Navbar component
// Demonstrates: Props, useState, useEffect, Event Handling, Conditional Rendering, React Router
function Navbar({ cartCount, currentUser, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Keep search input synced with URL query parameter when on /products
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get('search') || '';
    if (location.pathname === '/products') {
      setSearchQuery(urlSearch);
    }
  }, [location.pathname, location.search]);

  // Add subtle shadow when user scrolls down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
    setMobileMenuOpen(false);
  };

  const handleLogoutClick = () => {
    onLogout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Brand Logo */}
        <Link to="/" className="navbar__brand" aria-label="ShopEase Home">
          <LogoMark size={30} />
          <span className="navbar__brand-text">
            Shop<span>Ease</span>
          </span>
        </Link>

        {/* Desktop Search Bar */}
        <form className="navbar__search" onSubmit={handleSearchSubmit} role="search">
          <SearchIcon size={17} />
          <input
            type="search"
            placeholder="Search products, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              type="button"
              className="navbar__search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <CloseIcon size={14} />
            </button>
          )}
        </form>

        {/* Desktop Navigation Links */}
        <nav className="navbar__links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Products
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Categories
          </NavLink>
        </nav>

        {/* Action Buttons: Cart & Login/Account */}
        <div className="navbar__actions">
          <Link to="/cart" className="navbar__cart" aria-label={`Shopping cart with ${cartCount} items`}>
            <CartIcon size={20} />
            <span className="navbar__cart-label">Cart</span>
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </Link>

          {/* Conditional rendering: show user info & Logout if logged in, otherwise Login */}
          {currentUser ? (
            <div className="navbar__user">
              <span className="navbar__user-pill" title={currentUser.email}>
                <UserIcon size={16} />
                <span className="navbar__user-name">
                  {currentUser.name.split(' ')[0]}
                </span>
              </span>
              <button
                type="button"
                className="navbar__logout-btn"
                onClick={handleLogoutClick}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogoutIcon size={17} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn--primary btn--sm navbar__login-btn">
              <UserIcon size={16} />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="navbar__menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="navbar__mobile">
          <div className="container navbar__mobile-inner">
            <form className="navbar__mobile-search" onSubmit={handleSearchSubmit} role="search">
              <SearchIcon size={17} />
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
              <button type="submit" className="btn btn--primary btn--sm">
                Go
              </button>
            </form>

            <nav className="navbar__mobile-links" aria-label="Mobile navigation">
              <NavLink to="/" end className={({ isActive }) => `navbar__mobile-link ${isActive ? 'is-active' : ''}`}>
                Home
              </NavLink>
              <NavLink to="/products" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'is-active' : ''}`}>
                Products
              </NavLink>
              <NavLink to="/categories" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'is-active' : ''}`}>
                Categories
              </NavLink>
              <NavLink to="/cart" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'is-active' : ''}`}>
                Cart {cartCount > 0 ? `(${cartCount})` : ''}
              </NavLink>
              {currentUser ? (
                <div className="navbar__mobile-account">
                  <span>Signed in as <strong>{currentUser.name}</strong></span>
                  <button type="button" className="btn btn--outline btn--sm" onClick={handleLogoutClick}>
                    Logout
                  </button>
                </div>
              ) : (
                <div className="navbar__mobile-auth">
                  <Link to="/login" className="btn btn--primary btn--full">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn--outline btn--full">
                    Create Account
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
