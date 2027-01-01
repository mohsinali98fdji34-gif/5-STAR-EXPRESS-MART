import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Store, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function MobileBottomNav() {
  const { itemCount } = useCart();

  const items = [
    { to: '/mobile', label: 'Home', icon: Home },
    { to: '/categories', label: 'Grocery', icon: Store },
    { to: '/mobile', label: 'Search', icon: Search },
    { to: '/cart', label: 'Carts', icon: ShoppingBag, badge: itemCount },
    { to: '/account', label: 'Account', icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
      <nav className="w-full bg-[#0A3022]/18 backdrop-blur-2xl shadow-[0_-10px_30px_rgba(6,78,59,0.18),inset_0_1px_0_rgba(255,255,255,0.55)] px-2 pt-2.5 pb-safe pb-3 grid grid-cols-5 gap-1.5">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2.5 rounded-2xl backdrop-blur-xl transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-[#006837]/85 text-white shadow-[0_8px_18px_rgba(0,104,55,0.32),inset_0_1px_1px_rgba(255,255,255,0.45)]'
                  : 'bg-white/45 text-[#052E16] shadow-[0_6px_14px_rgba(6,78,59,0.1),inset_0_1px_1px_rgba(255,255,255,0.85)] hover:bg-white/65'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-[2.1]'}`} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FACC15] text-[#052E16] text-[9.5px] font-black flex items-center justify-center shadow-sm">
                      {badge}
                    </span>
                  )}
                </div>
                <span className={`text-[11px] leading-none ${isActive ? 'font-extrabold' : 'font-bold'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
