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
      <nav className="w-full bg-white/98 backdrop-blur-xl border-t border-neutral-200/90 shadow-[0_-6px_22px_rgba(0,0,0,0.08)] px-2 pt-2.5 pb-safe pb-3 grid grid-cols-5 gap-1.5">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2.5 rounded-2xl transition-all ${
                isActive ? 'bg-[#E8F5EC] text-[#006837]' : 'text-neutral-600 hover:text-[#006837]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-[2.1]'}`} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#16A34A] text-white text-[9.5px] font-black flex items-center justify-center border border-white">
                      {badge}
                    </span>
                  )}
                </div>
                <span className={`text-[11px] leading-none ${isActive ? 'font-extrabold' : 'font-semibold'}`}>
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
