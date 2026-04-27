import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut, Settings, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/#collection', label: 'Collection' },
    { to: '/cart', label: 'Cart' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-nav shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex justify-between items-center h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" id="nav-logo">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-accent to-amber flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-surface font-display font-black text-lg">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-tight text-text-primary">
                STEP<span className="text-accent">VAULT</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-text-muted -mt-1">Premium Kicks</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => {
              const isActive = location.pathname === link.to || (link.to.startsWith('/#') && location.pathname === '/');
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 py-2 group ${
                    isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-linear-to-r from-accent to-amber transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                to="/admin"
                className="relative text-xs uppercase tracking-[0.2em] font-medium text-accent hover:text-accent-light transition-colors duration-300 py-2 flex items-center gap-1.5"
                id="nav-admin-link"
              >
                <Settings size={13} />
                Admin
              </Link>
            )}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-all duration-300"
              id="nav-search-btn"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-all duration-300 group"
              id="nav-cart-link"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-linear-to-r from-accent to-amber text-surface text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-scale-in">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAdmin ? (
              <button
                onClick={handleLogout}
                className="p-2.5 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-accent transition-all duration-300"
                id="nav-logout-btn"
                aria-label="Logout"
              >
                <LogOut size={20} />
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border-default text-text-secondary hover:text-text-primary hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 text-xs uppercase tracking-widest font-medium"
                id="nav-login-link"
              >
                <User size={15} />
                Login
              </Link>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-3">
            <Link to="/cart" className="relative p-2" id="nav-cart-mobile" aria-label="Cart">
              <ShoppingCart size={22} className="text-text-secondary" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-linear-to-r from-accent to-amber text-surface text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
              id="nav-mobile-toggle"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-4 pb-4">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search sneakers, brands..."
              className="w-full bg-surface-card border border-border-default rounded-xl pl-12 pr-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all"
              id="search-input"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="glass-nav border-t border-border-subtle px-6 py-6 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.to}
              className="block py-3 text-sm uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className="block py-3 text-sm uppercase tracking-widest text-accent">
              Admin Dashboard
            </Link>
          )}
          <div className="pt-4 border-t border-border-subtle">
            {isAdmin ? (
              <button
                onClick={handleLogout}
                className="block py-3 text-sm uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="block py-3 text-sm uppercase tracking-widest text-text-secondary hover:text-accent transition-colors">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
