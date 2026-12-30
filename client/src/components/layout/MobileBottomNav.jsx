import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Heart, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function MobileBottomNav() {
  const { itemCount } = useCart();

  const items = [
    { to: '/mobile', label: 'Home', icon: Home },
    { to: '/products', label: 'Wishlist', icon: Heart },
    { to: '/cart', label: 'Orders', icon: ShoppingBag, badge: itemCount },
    { to: '/account', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-[#031F14]/35 backdrop-blur-2xl border-t border-white/25 shadow-[0_-10px_30px_rgba(0,0,0,0.25)]">
      <div className="px-3 pt-2.5 pb-2.5 grid grid-cols-4 gap-2.5">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-2xl backdrop-blur-xl transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-emerald-400/28 border border-[#FACC15]/85 text-[#FFE100] shadow-[0_0_18px_rgba(250,204,21,0.32),inset_0_1px_2px_rgba(255,255,255,0.65)]'
                  : 'bg-white/12 border border-white/30 text-white shadow-[0_6px_16px_rgba(0,0,0,0.24),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:bg-white/20'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 drop-shadow-sm ${
                      isActive ? 'text-[#FFE100] stroke-[2.5]' : 'text-white stroke-[2.2]'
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
                    isActive ? 'font-extrabold text-[#FFE100]' : 'font-bold text-white'
                  }`}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
