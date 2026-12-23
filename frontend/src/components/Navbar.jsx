import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, UserRound, LogOut, Menu, X, Cpu } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { user, logout, cartCount } = useStore();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const signOut = () => { logout(); setOpen(false); navigate('/'); };
  const links = <>
    <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
    <NavLink to="/products" onClick={() => setOpen(false)}>Shop</NavLink>
    {user && <NavLink to="/orders" onClick={() => setOpen(false)}>My Orders</NavLink>}
    {user?.role === 'admin' && <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>}
  </>;
  return <header className="site-header"><div className="container nav-wrap">
    <Link className="brand" to="/"><span className="brand-icon"><Cpu size={21}/></span>tech<span>zone</span></Link>
    <nav className={open ? 'nav-links show' : 'nav-links'}>{links}</nav>
    <div className="nav-actions">
      <Link className="icon-link cart-link" to="/cart" aria-label="Shopping cart"><ShoppingBag size={20}/><span className="cart-count">{cartCount}</span></Link>
      {user ? <button className="user-button" onClick={signOut}><LogOut size={17}/><span>Logout</span></button> : <Link className="login-link" to="/login"><UserRound size={17}/> Login</Link>}
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </div></header>;
}
