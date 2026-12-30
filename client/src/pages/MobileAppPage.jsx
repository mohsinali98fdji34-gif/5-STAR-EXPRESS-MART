import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  Bell,
  ShoppingBag,
  Search,
  SlidersHorizontal,
  Heart,
  Plus,
  Star,
  ArrowRight,
  Home,
  LayoutGrid,
  User,
  X,
  Tag,
  Wifi,
  BatteryFull,
  Signal,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import MobileHero4D from '../components/3d/MobileHero4D';
import LiveWallpaper4D from '../components/3d/LiveWallpaper4D';
import { categories } from '../data/categories';
import { products, formatPKR } from '../data/products';
import { useCart } from '../context/CartContext';

const storyCategories = [
  { id: 'groceries', label: 'Groceries', image: '/images/cat-groceries.png', to: '/products?category=groceries', bg: 'bg-[#EEF6F0]' },
  { id: 'snacks-beverages', label: 'Snacks', image: '/images/cat-snacks.png', to: '/products?category=snacks-beverages', bg: 'bg-[#FDF5E7]' },
  { id: 'household', label: 'Household', image: '/images/cat-household.png', to: '/products?category=household', bg: 'bg-[#EDF5F7]' },
  { id: 'personal-care', label: 'Personal', image: '/images/cat-personal-care.png', to: '/products?category=personal-care', bg: 'bg-[#F3F1F8]' },
  { id: 'bakery', label: 'Bakery', image: '/images/cat-bakery.png', to: '/products?category=bakery', bg: 'bg-[#FBF2E8]' },
];

function LuxuryMobileHome({ isFramed = false }) {
  const { itemCount, setIsDrawerOpen, addItem } = useCart();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('home');
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bestSellers = products
    .filter((p) =>
      searchText.trim()
        ? p.name.toLowerCase().includes(searchText.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(searchText.toLowerCase())
        : p.category !== 'cafeteria'
    )
    .slice(0, 6);

  return (
    <div
      className={`relative flex flex-col bg-[#031E14] text-white select-none ${
        isFramed ? 'h-full w-full overflow-hidden rounded-[44px]' : 'min-h-screen w-full'
      }`}
    >
      {/* Live 4D Moving Green Motion-Graphics Wallpaper */}
      <LiveWallpaper4D />

      {/* iOS Status Bar inside Desktop Titanium Frame */}
      {isFramed && (
        <div className="relative z-40 flex items-center justify-between px-7 pt-3 pb-1 text-white text-[13px] font-bold shrink-0 bg-black/15 backdrop-blur-md">
          <span>9:41</span>
          <div className="w-[104px] h-[28px] bg-black rounded-full flex items-center justify-end pr-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#1a2233]" />
          </div>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <BatteryFull className="w-5 h-5 fill-[#0A1F14]" />
          </div>
        </div>
      )}

      {/* Scrollable Body */}
      <div className={`relative z-10 flex-1 ${isFramed ? 'overflow-y-auto no-scrollbar' : ''} pb-28`}>
        {/* 1. Top Search Bar with Matching Orbiting Green LED Border */}
        <div className="px-2.5 pt-3 pb-1.5">
          <div className="glow-orbit-card rounded-full p-[2.5px] shadow-[0_0_16px_rgba(34,197,94,0.3),0_8px_20px_-6px_rgba(0,0,0,0.35)]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchText.trim()) {
                  navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
                } else {
                  navigate('/products');
                }
              }}
              className="relative z-[1] flex items-center w-full rounded-full bg-[#042417]/88 backdrop-blur-xl"
            >
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search for products..."
                className="w-full h-11 pl-4 pr-13 rounded-full bg-transparent text-[13.5px] font-medium text-white placeholder:text-emerald-200/75 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="absolute right-1 w-9 h-9 rounded-full bg-gradient-to-b from-[#22C55E] to-[#006837] border border-[#86EFAC]/60 text-white shadow-[0_0_12px_rgba(34,197,94,0.5),inset_0_1px_1px_rgba(255,255,255,0.45)] flex items-center justify-center active:scale-90 transition-transform"
              >
                <Search className="w-4 h-4 stroke-[2.6]" />
              </button>
            </form>
          </div>
        </div>

        {/* 2. Featured 4D Hero Storefront Card */}
        <div className="px-0.5">
          <MobileHero4D />
        </div>

        {/* 4. Circular Category Story Icons Row */}
        <section className="mt-5 px-4">
          <div className="flex items-start gap-3.5 overflow-x-auto no-scrollbar pb-1">
            {storyCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(cat.to)}
                className="flex flex-col items-center gap-1.5 shrink-0 group active:scale-95 transition-transform"
              >
                <div
                  className={`w-[58px] h-[58px] rounded-full ${cat.bg} border border-emerald-900/8 shadow-[0_4px_12px_rgba(6,78,59,0.06)] flex items-center justify-center overflow-hidden p-1.5`}
                >
                  {cat.icon ? (
                    <cat.icon className="w-6 h-6 text-[#006837]" />
                  ) : (
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform"
                    />
                  )}
                </div>
                <span className="text-[11px] font-bold text-white drop-shadow-sm leading-tight">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

      </div>

      {/* Slide-out Quick Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-white z-[60] p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-black text-lg text-[#052E16]">
                    5 Stars Express
                  </h2>
                  <button onClick={() => setMenuOpen(false)} className="p-1.5 rounded-full bg-emerald-50">
                    <X className="w-4 h-4 text-[#052E16]" />
                  </button>
                </div>
                <div className="space-y-1.5">
                  {[
                    ['Home', '/mobile'],
                    ['All Products', '/products'],
                    ['Categories', '/categories'],
                    ['About Us', '/about'],
                    ['Contact', '/contact'],
                    ['My Account', '/account'],
                  ].map(([label, path]) => (
                    <button
                      key={path}
                      onClick={() => {
                        setMenuOpen(false);
                        navigate(path);
                      }}
                      className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm text-[#052E16] hover:bg-emerald-50 hover:text-[#006837] transition-colors"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-neutral-400">
                Johar Town, Lahore • Open 8 AM – 11 PM
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 7. True Crystal Liquid-Glass Bottom Navigation Bar */}
      <nav
        className={`${
          isFramed ? 'absolute' : 'fixed'
        } bottom-0 left-0 right-0 z-30 bg-[#031F14]/35 backdrop-blur-2xl border-t border-white/25 shadow-[0_-10px_30px_rgba(0,0,0,0.25)] px-3 pt-2.5 ${
          isFramed ? 'pb-4' : 'pb-safe pb-3'
        }`}
      >
        <div className="grid grid-cols-4 gap-2.5">
          {[
            { id: 'home', label: 'Home', icon: Home, to: null },
            { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length, to: null },
            { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: itemCount, to: '/cart' },
            { id: 'profile', label: 'Profile', icon: User, to: '/account' },
          ].map(({ id, label, icon: Icon, badge, to }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  if (to) navigate(to);
                }}
                className={`relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-2xl backdrop-blur-xl transition-all duration-200 active:scale-95 ${
                  active
                    ? 'bg-emerald-400/28 border border-[#FACC15]/85 text-[#FFE100] shadow-[0_0_18px_rgba(250,204,21,0.32),inset_0_1px_2px_rgba(255,255,255,0.65)]'
                    : 'bg-white/12 border border-white/30 text-white shadow-[0_6px_16px_rgba(0,0,0,0.24),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:bg-white/20'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 drop-shadow-sm ${
                      active ? 'text-[#FFE100] stroke-[2.5]' : 'text-white stroke-[2.2]'
                    }`}
                  />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FACC15] text-[#052E16] text-[9.5px] font-black flex items-center justify-center border border-[#064E3B]">
                      {badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11.5px] leading-none tracking-tight drop-shadow-sm ${
                    active ? 'font-extrabold text-[#FFE100]' : 'font-bold text-white'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
        {isFramed && <div className="w-28 h-1 rounded-full bg-white/70 mx-auto mt-3" />}
      </nav>
    </div>
  );
}

export default function MobileAppPage() {
  const [fullscreen, setFullscreen] = useState(false);

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[150] bg-[#F8FAF8] overflow-y-auto">
        <button
          onClick={() => setFullscreen(false)}
          className="fixed top-3 right-3 z-[160] h-9 px-3 rounded-full bg-[#064E3B] text-white text-xs font-bold shadow-3d flex items-center gap-1.5"
        >
          <Minimize2 className="w-3.5 h-3.5" /> Exit Frame
        </button>
        <LuxuryMobileHome isFramed={false} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2F6F3] via-[#E8F2EC] to-[#DDECE2] py-6 sm:py-10 px-4 flex flex-col items-center justify-center relative overflow-hidden">
      {/* On Real Phones: full-width native view */}
      <div className="md:hidden fixed inset-0 z-[140] bg-[#031E14] overflow-y-auto">
        <LuxuryMobileHome isFramed={false} />
      </div>

      {/* Desktop Top Header Controls */}
      <div className="hidden md:flex items-center justify-between w-full max-w-[420px] mb-4 text-[#052E16]">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#16A34A]">
            Mobile Home Preview
          </p>
          <h1 className="font-display font-black text-lg leading-tight">
            iPhone 17 Pro Max
          </h1>
        </div>
        <button
          onClick={() => setFullscreen(true)}
          className="h-9 px-3.5 rounded-full bg-white border border-emerald-900/10 shadow-sm text-xs font-bold inline-flex items-center gap-1.5 hover:bg-emerald-50 transition-colors"
        >
          <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
        </button>
      </div>

      {/* Clean White-Bezel Realistic iPhone Frame */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block relative p-[12px] rounded-[56px] bg-gradient-to-b from-[#2A2E33] via-[#181B1F] to-[#262A2F] shadow-[0_36px_80px_-20px_rgba(6,78,59,0.32),0_0_0_2px_rgba(255,255,255,0.2)]"
        style={{ width: '420px', height: '860px' }}
      >
        <div className="w-full h-full rounded-[44px] bg-black p-[2px] overflow-hidden shadow-inner">
          <LuxuryMobileHome isFramed={true} />
        </div>
      </motion.div>
    </div>
  );
}
