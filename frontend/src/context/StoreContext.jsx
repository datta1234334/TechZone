import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('techzone_user')) || null; } catch { return null; }
  });
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('techzone_cart')) || []; } catch { return []; }
  });

  useEffect(() => localStorage.setItem('techzone_cart', JSON.stringify(cart)), [cart]);

  const login = (data) => {
    localStorage.setItem('techzone_token', data.token);
    localStorage.setItem('techzone_user', JSON.stringify(data));
    setUser(data);
  };
  const logout = () => {
    localStorage.removeItem('techzone_token');
    localStorage.removeItem('techzone_user');
    setUser(null);
  };
  const addToCart = (product) => setCart((old) => {
    const found = old.find((item) => item._id === product._id);
    return found ? old.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item) : [...old, { ...product, quantity: 1 }];
  });
  const changeQuantity = (id, quantity) => setCart((old) => old.map((item) => item._id === id ? { ...item, quantity: Math.max(1, Math.min(Number(quantity) || 1, item.stock || 99)) } : item));
  const removeFromCart = (id) => setCart((old) => old.filter((item) => item._id !== id));
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const value = useMemo(() => ({ user, login, logout, cart, addToCart, changeQuantity, removeFromCart, clearCart, cartCount, cartTotal }), [user, cart, cartCount, cartTotal]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
