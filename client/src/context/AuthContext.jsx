import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const AuthContext = createContext();

const USER_STORAGE_KEY = '5stars_user_v1';

export function AuthProvider({ children }) {
  const { showToast } = useToast();
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [user]);

  const login = async (email, password) => {
    // Attempt live backend login first, gracefully fall back to local demo auth
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser({ ...data.user, token: data.token });
        showToast(`Welcome back, ${data.user.name}!`, 'success');
        return { ok: true };
      }
    } catch {
      // backend offline — proceed with local account
    }
    const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    setUser({
      id: 'local-user-1',
      name,
      email,
      phone: '+92 300 1234567',
      address: 'Block H, Johar Town, Lahore',
      loyaltyPoints: 450,
      tier: 'Emerald Star',
    });
    showToast(`Signed in as ${name}`, 'success');
    return { ok: true };
  };

  const register = async ({ name, email, phone, password }) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser({ ...data.user, token: data.token });
        showToast(`Welcome to 5 Stars, ${data.user.name}!`, 'success');
        return { ok: true };
      }
    } catch {
      // backend offline — proceed with local account
    }
    setUser({
      id: 'local-' + Date.now(),
      name,
      email,
      phone: phone || '+92 300 1234567',
      address: 'Johar Town, Lahore',
      loyaltyPoints: 200,
      tier: 'Emerald Member',
    });
    showToast(`Account created! Welcome, ${name}`, 'success');
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out successfully', 'info');
  };

  const updateProfile = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    showToast('Profile updated', 'success');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
