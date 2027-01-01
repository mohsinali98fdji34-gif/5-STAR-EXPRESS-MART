import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ChevronDown,
  Heart,
  Search,
  ChevronRight,
  Star,
  Home,
  Store,
  ShoppingBag,
  User,
  Percent,
  Plus,
  Sparkles,
  Wifi,
  BatteryFull,
  Signal,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { products, formatPKR } from '../data/products';
import { useCart } from '../context/CartContext';

const quickServices = [
  { id: 'offers', label: 'Offers', isBadge: true, to: '/categories', tag: '' },
  { id: 'mart', label: '5★ Mart', image: '/images/cat-groceries.png', to: '/categories', tag: '' },
  { id: 'snacks', label: 'Snacks', image: '/images/cat-snacks.png', to: '/categories', tag: '' },
  { id: 'care', label: 'Personal', image: '/images/cat-personal-care.png', to: '/categories', tag: '' },
  { id: 'bakery', label: 'Bakery', image: '/images/cat-bakery.png', to: '/categories', tag: 'Up to -25%' },
];

const circleCategories = [
  { id: 'groceries', label: 'Groceries', image: '/images/cat-groceries.png' },
  { id: 'snacks', label: 'Snacks', image: '/images/cat-snacks.png' },
  { id: 'household', label: 'Household', image: '/images/cat-household.png' },
  { id: 'bakery', label: 'Bakery', image: '/images/cat-bakery.png' },
  { id: 'care', label: 'Care', image: '/images/cat-personal-care.png' },
  { id: 'cafeteria', label: 'Fast Food', image: '/images/cat-cafeteria.png' },
];

const promoCards = [
  {
    id: 'deal-fest',
    topTag: 'NEW YEAR DEAL FEST',
    title: 'up to 30% off',
    sub: 'On groceries & snacks',
    gradient: 'from-[#064E3B] via-[#006837] to-[#16A34A]',
    image: '/images/cat-groceries.png',
    pill: 'Shop Now',
  },
  {
    id: 'rewards',
    topTag: '5★ REWARDS',
    title: 'Start 2027',
    sub: 'with exciting gifts & points',
    gradient: 'from-[#0B6B3A] via-[#16A34A] to-[#22C55E]',
    image: '/images/cat-snacks.png',
    pill: 'Earn Points',
  },
  {
    id: 'essentials',
    topTag: 'DAILY SAVINGS',
    title: 'Up to 25% off',
    sub: 'your home essentials',
    gradient: 'from-[#043628] via-[#065F46] to-[#10B981]',
    image: '/images/cat-bakery.png',
    pill: 'Grab Deals',
  },
];

function FoodpandaStyleMobile({ isFramed = false }) {
  const { itemCount, setIsDrawerOpen, addItem } = useCart();
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [activeTab, setActiveTab] = useState('home');

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const featuredItems = products
    .filter((p) =>
      searchText.trim()
        ? p.name.toLowerCase().includes(searchText.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(searchText.toLowerCase())
        : true
    )
    .slice(0, 6);

  return (
    <div
      className={`relative flex flex-col bg-white text-[#052E16] select-none ${
        isFramed ? 'h-full w-full overflow-hidden rounded-[44px]' : 'min-h-[100dvh] w-full'
      }`}
    >
      {/* iOS Status Bar (Desktop Frame Only) */}
      {isFramed && (
        <div className="relative z-40 flex items-center justify-between px-7 pt-3 pb-1 text-white text-[13px] font-bold shrink-0 bg-[#006837]">
          <span>5:39</span>
          <div className="w-[104px] h-[28px] bg-black rounded-full flex items-center justify-end pr-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#1a2233]" />
          </div>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <BatteryFull className="w-5 h-5 fill-white" />
          </div>
        </div>
      )}

      {/* Scrollable Feed */}
      <div className={`flex-1 ${isFramed ? 'overflow-y-auto no-scrollbar' : ''} pb-24`}>
        {/* 1. Vibrant Emerald Curved Hero Header with Full-Bleed Storefront Background */}
        <section
          className="relative text-white pb-10 px-4 overflow-hidden bg-[#064E3B] min-h-[260px] flex flex-col justify-between"
          style={{ paddingTop: isFramed ? '0.75rem' : 'max(0.75rem, env(safe-area-inset-top))' }}
        >
          {/* Full-Background Storefront Photo */}
          <img
            src="/images/storefront-photo.jpg"
            alt="5 Stars Express Mart Storefront"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-right scale-[1.03]"
          />

          {/* Smooth Emerald Gradient Overlay so text pops while shop sign shines clearly */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(98deg, rgba(4,47,34,0.92) 0%, rgba(6,78,59,0.78) 38%, rgba(0,104,55,0.34) 68%, rgba(4,47,34,0.16) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#064E3B]/80 via-[#064E3B]/40 to-transparent"
          />

          {/* Top Location & Wishlist Row */}
          <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-1.5 text-left drop-shadow"
            >
              <MapPin className="w-4 h-4 text-[#FACC15] shrink-0" />
              <span className="font-display font-bold text-[14px] text-white">
                Johar Town, Lahore
              </span>
              <ChevronDown className="w-4 h-4 text-white/85" />
            </button>

            <button
              onClick={() => setActiveTab('home')}
              aria-label="Wishlist"
              className="relative w-9 h-9 rounded-full bg-white text-[#052E16] shadow-md flex items-center justify-center active:scale-95 transition-transform"
            >
              <Heart className={`w-4.5 h-4.5 ${wishlist.length > 0 ? 'fill-[#16A34A] text-[#16A34A]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FACC15] text-[#052E16] text-[9px] font-black flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>

          {/* Full-Width Pure White Search Pill */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative z-10 mb-6"
          >
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search 5 Stars Express Mart"
              className="w-full h-11 pl-11 pr-4 rounded-full bg-white/95 backdrop-blur-md text-[13.5px] font-medium text-[#052E16] placeholder:text-neutral-500 shadow-[0_6px_18px_rgba(0,0,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </form>

          {/* Promo Headline Over Full-Bleed Storefront */}
          <div className="relative z-10 max-w-[74%] space-y-2 pb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FACC15] text-[#052E16] text-[10px] font-black uppercase tracking-wider shadow-sm">
              5★ Express Deal
            </span>
            <h1 className="font-display font-black text-[22px] leading-[1.16] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
              Make 2027 fresh with up to{' '}
              <span className="text-[#FACC15]">30% off</span> daily deals!
            </h1>
            <button
              onClick={() => navigate('/categories')}
              className="inline-flex items-center gap-1 text-[13px] font-extrabold text-white underline underline-offset-4 hover:text-[#FACC15] transition-colors drop-shadow"
            >
              Order now <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* Smooth Curved Bottom Edge */}
          <svg
            viewBox="0 0 420 20"
            preserveAspectRatio="none"
            className="absolute -bottom-px left-0 right-0 w-full h-4 pointer-events-none z-10"
          >
            <path d="M0,18 Q210,0 420,18 L420,20 L0,20 Z" fill="#F1F8F3" />
          </svg>
        </section>

        {/* 2. Quick Service Shortcuts Strip (Soft Pale Mint Band) */}
        <section className="bg-[#F1F8F3] px-3 pt-2 pb-4">
          <div className="grid grid-cols-5 gap-1.5">
            {quickServices.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.to)}
                className="relative flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
              >
                {item.tag && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 px-1.5 py-0.5 rounded-full bg-[#006837] text-white text-[8px] font-bold whitespace-nowrap shadow-sm">
                    {item.tag}
                  </span>
                )}
                <div className="w-[56px] h-[52px] rounded-2xl bg-white shadow-[0_4px_12px_rgba(6,78,59,0.08)] flex items-center justify-center overflow-hidden p-1">
                  {item.isBadge ? (
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#006837] text-white flex items-center justify-center shadow-sm">
                      <Percent className="w-5 h-5 stroke-[2.8]" />
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  )}
                </div>
                <span className="text-[10.5px] font-bold text-[#052E16] leading-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Horizontal Category Circles Row (Clean White) */}
        <section className="px-3 pt-4 pb-2 bg-white">
          <div className="flex items-start gap-4 overflow-x-auto no-scrollbar pb-1">
            {circleCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate('/categories')}
                className="flex flex-col items-center gap-1.5 shrink-0 active:scale-95 transition-transform"
              >
                <div className="w-[62px] h-[62px] rounded-2xl bg-[#F8FAF9] border border-emerald-900/8 shadow-sm overflow-hidden p-1">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <span className="text-[11px] font-bold text-[#052E16] leading-tight">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Three Vertical Promo Deal Posters Carousel (Foodpanda Style) */}
        <section className="px-3 pt-3 pb-2 bg-white">
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {promoCards.map((card) => (
              <motion.button
                key={card.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate('/categories')}
                className={`relative w-[138px] h-[196px] shrink-0 rounded-3xl bg-gradient-to-b ${card.gradient} text-white p-3 flex flex-col justify-between text-center overflow-hidden shadow-[0_10px_22px_-8px_rgba(6,78,59,0.36)]`}
              >
                <div className="relative z-10 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#052E16]/55 text-[#FACC15] text-[8.5px] font-black tracking-wide uppercase">
                    {card.topTag}
                  </span>
                  <h3 className="font-display font-black text-[18px] leading-[1.08]">
                    {card.title}
                  </h3>
                  <p className="text-[10px] text-emerald-50/90 leading-tight">
                    {card.sub}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-1.5">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-20 h-16 object-cover rounded-xl border border-white/40 shadow-md"
                  />
                  <span className="px-3 py-1 rounded-full bg-[#FACC15] text-[#052E16] text-[10px] font-black shadow-sm">
                    {card.pill}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* 5. Order Again / Featured Horizontal Cards */}
        <section className="px-3 pt-4 pb-6 bg-white">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-black text-[18px] text-[#052E16]">
              Order again
            </h2>
            <button
              onClick={() => navigate('/categories')}
              className="text-xs font-bold text-[#006837] inline-flex items-center gap-0.5"
            >
              See all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {featuredItems.map((item) => {
              const liked = wishlist.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="w-[244px] shrink-0 rounded-2xl bg-white border border-neutral-200/80 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.12)] overflow-hidden"
                >
                  {/* Wide Photo */}
                  <div className="relative h-32 w-full bg-emerald-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      onClick={() => navigate(`/product/${item.slug}`)}
                      className="w-full h-full object-cover cursor-pointer"
                    />
                    <button
                      onClick={() => toggleWishlist(item.id)}
                      aria-label="Toggle wishlist"
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center active:scale-90 transition-transform"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          liked ? 'fill-[#16A34A] text-[#16A34A]' : 'text-neutral-600'
                        }`}
                      />
                    </button>
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-white/90 text-[#052E16] text-[10px] font-bold shadow-sm">
                      {item.badge || 'Fresh'}
                    </span>
                  </div>

                  {/* PRO Free Delivery Ribbon */}
                  <div className="px-3 py-1.5 bg-[#EAF6EE] text-[#006837] text-[10.5px] font-bold flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#006837] text-[#FACC15] text-[9px] font-black inline-flex items-center gap-0.5">
                      <Sparkles className="w-2.5 h-2.5" /> PRO
                    </span>
                    Free delivery over Rs. 2,500
                  </div>

                  {/* Details Row */}
                  <div className="p-3 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-[13.5px] text-[#052E16] line-clamp-1">
                        {item.name}
                      </h3>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#052E16] shrink-0">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                        {item.rating}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-500">
                      From 25 min • {item.unit}
                    </p>
                    <div className="pt-1.5 flex items-center justify-between">
                      <span className="font-display font-black text-[14px] text-[#006837]">
                        {formatPKR(item.price)}
                      </span>
                      <button
                        onClick={() => addItem(item, 1)}
                        className="h-7 px-3 rounded-full bg-[#16A34A] hover:bg-[#006837] text-white text-[11px] font-bold inline-flex items-center gap-1 active:scale-95 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 6. Full-Width Borderless Liquid-Glass Bottom Navigation Bar */}
      <div
        className={`${
          isFramed ? 'absolute bottom-0' : 'fixed bottom-0'
        } left-0 right-0 z-30`}
      >
        <nav className={`w-full bg-[#0A3022]/18 backdrop-blur-2xl shadow-[0_-10px_30px_rgba(6,78,59,0.18),inset_0_1px_0_rgba(255,255,255,0.55)] px-2 pt-2.5 ${isFramed ? 'pb-4' : 'pb-safe pb-3'} grid grid-cols-5 gap-1.5`}>
          {[
            { id: 'home', label: 'Home', icon: Home, to: null },
            { id: 'grocery', label: 'Grocery', icon: Store, to: '/categories' },
            { id: 'search', label: 'Search', icon: Search, to: null },
            { id: 'carts', label: 'Carts', icon: ShoppingBag, badge: itemCount, to: 'cart' },
            { id: 'account', label: 'Account', icon: User, to: '/account' },
          ].map(({ id, label, icon: Icon, badge, to }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  if (to === 'cart') setIsDrawerOpen(true);
                  else if (to) navigate(to);
                }}
                className={`relative flex flex-col items-center justify-center gap-1 py-2.5 rounded-2xl backdrop-blur-xl transition-all duration-200 active:scale-95 ${
                  active
                    ? 'bg-[#006837]/85 text-white shadow-[0_8px_18px_rgba(0,104,55,0.32),inset_0_1px_1px_rgba(255,255,255,0.45)]'
                    : 'bg-white/45 text-[#052E16] shadow-[0_6px_14px_rgba(6,78,59,0.1),inset_0_1px_1px_rgba(255,255,255,0.85)] hover:bg-white/65'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-6 h-6 ${active ? 'stroke-[2.5]' : 'stroke-[2.1]'}`} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FACC15] text-[#052E16] text-[9.5px] font-black flex items-center justify-center shadow-sm">
                      {badge}
                    </span>
                  )}
                </div>
                <span className={`text-[11px] leading-none ${active ? 'font-extrabold' : 'font-bold'}`}>
                  {label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default function MobileAppPage() {
  const [fullscreen, setFullscreen] = useState(false);

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[150] bg-white overflow-y-auto">
        <button
          onClick={() => setFullscreen(false)}
          className="fixed top-3 right-3 z-[160] h-9 px-3 rounded-full bg-[#064E3B] text-white text-xs font-bold shadow-3d flex items-center gap-1.5"
        >
          <Minimize2 className="w-3.5 h-3.5" /> Exit Frame
        </button>
        <FoodpandaStyleMobile isFramed={false} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2F6F3] via-[#E8F2EC] to-[#DDECE2] py-6 sm:py-10 px-4 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Real Phone Fullscreen Native Experience (Zero top/bottom borders) */}
      <div className="md:hidden fixed inset-0 w-screen h-[100dvh] z-[140] bg-[#064E3B] overflow-y-auto no-scrollbar">
        <FoodpandaStyleMobile isFramed={false} />
      </div>

      {/* Desktop Top Header Controls */}
      <div className="hidden md:flex items-center justify-between w-full max-w-[420px] mb-4 text-[#052E16]">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#16A34A]">
            Live App Preview
          </p>
          <h1 className="font-display font-black text-lg leading-tight">
            5 Stars Express Mobile
          </h1>
        </div>
        <button
          onClick={() => setFullscreen(true)}
          className="h-9 px-3.5 rounded-full bg-white border border-emerald-900/10 shadow-sm text-xs font-bold inline-flex items-center gap-1.5 hover:bg-emerald-50 transition-colors"
        >
          <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
        </button>
      </div>

      {/* Realistic iPhone Titanium Frame */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block relative p-[12px] rounded-[56px] bg-gradient-to-b from-[#2A2E33] via-[#181B1F] to-[#262A2F] shadow-[0_36px_80px_-20px_rgba(6,78,59,0.32),0_0_0_2px_rgba(255,255,255,0.2)]"
        style={{ width: '420px', height: '860px' }}
      >
        <div className="w-full h-full rounded-[44px] bg-black p-[2px] overflow-hidden shadow-inner">
          <FoodpandaStyleMobile isFramed={true} />
        </div>
      </motion.div>
    </div>
  );
}
