import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Heart, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function MobileBottomNav() {
  const { itemCount } = useCart();

  const items = [
    { to: '/mobile', label: 'Home', icon: Home },
    { to: '/categories', label: 'Wishlist', icon: Heart },
    { to: '/cart', label: 'Orders', icon: ShoppingBag, badge: itemCount },
    { to: '/account', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-white/96 backdrop-blur-xl border-t border-emerald-900/10 shadow-[0_-8px_24px_rgba(6,78,59,0.08)]">
      <div className="px-3 pt-2.5 pb-2.5 grid grid-cols-4 gap-2.5">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-2xl transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-emerald-50 border border-[#16A34A] text-[#006837] shadow-sm'
                  : 'bg-neutral-50 border border-neutral-200/80 text-neutral-600 hover:bg-emerald-50/50 hover:text-[#006837]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 ${
                      isActive ? 'text-[#006837] stroke-[2.5]' : 'text-neutral-600 stroke-[2.1]'
                    }`}
                  />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#16A34A] text-white text-[9.5px] font-black flex items-center justify-center border border-white">
                      {badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11.5px] leading-none tracking-tight ${
                    isActive ? 'font-extrabold text-[#006837]' : 'font-bold text-neutral-700'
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
