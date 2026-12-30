import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Clock,
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Coffee,
  Home,
  ShoppingBag,
  Grid2X2,
  Info,
  Mail,
} from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { products, formatPKR } from '../../data/products';

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/products', label: 'Products', icon: ShoppingBag },
  { to: '/categories', label: 'Categories', icon: Grid2X2 },
  { to: '/cafeteria', label: 'Cafeteria', icon: Coffee },
  { to: '/about', label: 'About Us', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export default function Navbar() {
  const { itemCount, setIsDrawerOpen } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Emerald Info Strip matching Storefront Identity */}
      <div className="bg-[#064E3B] text-white text-[11px] sm:text-xs border-b border-emerald-400/20">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-5 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
              <span className="font-medium">Johar Town, Lahore</span>
            </span>
            <a
              href="tel:+923001234567"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#FACC15] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>+92 300 1234567</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap text-emerald-100">
              <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Open 8 AM – 11 PM</span>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/mobile"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-[10px] tracking-wide transition-colors"
            >
              📱 iPhone App
            </Link>
            <span className="hidden md:inline text-emerald-200">Free delivery over Rs. 2,500</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FACC15] text-[#052E16] font-bold text-[10px] tracking-wide uppercase">
              5★ Express
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-xl shadow-card-soft border-b border-emerald-900/10'
            : 'bg-white/96 backdrop-blur-md border-b border-emerald-900/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-[70px] flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="shrink-0 focus:outline-none">
            <BrandLogo variant="light" size="sm" className="sm:h-11" />
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden xl:flex items-center gap-1 bg-emerald-50/70 p-1.5 rounded-full border border-emerald-900/5">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#006837] text-white shadow-emerald-glow'
                      : 'text-[#052E16] hover:bg-white hover:text-[#006837]'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Search + Cart + Account + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-1 xl:flex-none justify-end">
            {/* Search Box */}
            <div ref={searchRef} className="relative hidden md:block w-52 lg:w-60">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Search products..."
                  className="w-full h-10 pl-4 pr-11 rounded-full bg-emerald-50/70 border border-emerald-900/10 text-sm text-[#052E16] placeholder:text-emerald-900/45 focus:outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 transition-all"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1 w-8 h-8 rounded-full bg-[#006837] hover:bg-[#16A34A] text-white flex items-center justify-center transition-colors shadow-sm"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <AnimatePresence>
                {searchOpen && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-3d border border-emerald-900/10 overflow-hidden z-50"
                  >
                    {searchResults.length > 0 ? (
                      <div className="divide-y divide-emerald-900/5">
                        {searchResults.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                              navigate(`/product/${p.slug}`);
                            }}
                            className="w-full flex items-center gap-3 p-3 hover:bg-emerald-50/70 text-left transition-colors"
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-11 h-11 rounded-xl object-cover bg-emerald-50 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-[#052E16] truncate">{p.name}</p>
                              <p className="text-xs text-emerald-700">{p.categoryName}</p>
                            </div>
                            <span className="text-xs font-bold text-[#006837] whitespace-nowrap">
                              {formatPKR(p.price)}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-sm text-emerald-900/60">
                        No products match "{searchQuery}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User Account */}
            <Link
              to="/account"
              aria-label="User Account"
              className="hidden sm:inline-flex items-center gap-2 h-10 px-3 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#052E16] border border-emerald-900/10 transition-all"
            >
              <User className="w-4 h-4 text-[#006837]" />
              <span className="hidden lg:inline text-xs font-semibold max-w-[90px] truncate">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open Shopping Cart"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#064E3B] hover:bg-[#006837] text-white shadow-emerald-glow transition-all active:scale-95"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              <AnimatePresence mode="popLayout">
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#FACC15] text-[#052E16] text-[11px] font-black flex items-center justify-center shadow-sm border-2 border-white"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile/Tablet Hamburger */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 text-[#052E16] border border-emerald-900/10 hover:bg-emerald-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-b border-emerald-900/10 shadow-3d overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              {/* Mobile Search */}
              <form onSubmit={(e) => { handleSearchSubmit(e); setMobileMenuOpen(false); }} className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search groceries, snacks, cafeteria..."
                  className="w-full h-11 pl-4 pr-12 rounded-2xl bg-emerald-50/80 border border-emerald-900/10 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 w-8 h-8 rounded-xl bg-[#006837] text-white flex items-center justify-center"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2">
                {navLinks.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-[#006837] text-white shadow-emerald-glow'
                          : 'bg-emerald-50/60 text-[#052E16] hover:bg-emerald-100/80'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {label}
                  </NavLink>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 h-11 rounded-2xl border border-emerald-900/15 bg-white text-sm font-semibold text-[#052E16]"
                >
                  <User className="w-4 h-4 text-[#006837]" />
                  {user ? user.name : 'My Account'}
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 h-11 rounded-2xl bg-[#FACC15] text-[#052E16] text-sm font-bold shadow-gold-glow"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Cart ({itemCount})
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
