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
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-50 pb-safe">
      <nav className="bg-white/95 backdrop-blur-xl rounded-full border border-neutral-200/80 shadow-[0_12px_32px_rgba(0,0,0,0.16)] px-2 py-1.5 grid grid-cols-5 gap-1">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-full transition-all ${
                isActive ? 'bg-[#E8F5EC] text-[#006837]' : 'text-neutral-500 hover:text-[#006837]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className={`w-4.5 h-4.5 ${isActive ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#16A34A] text-white text-[9px] font-black flex items-center justify-center border border-white">
                      {badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] leading-none ${isActive ? 'font-extrabold' : 'font-semibold'}`}>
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
