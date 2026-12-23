import { ArrowRight, ShieldCheck, Truck, Headphones, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function Home(){
 const [products,setProducts]=useState([]); const [loading,setLoading]=useState(true);
 useEffect(()=>{api.get('/products').then(r=>setProducts(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false));},[]);
 return <>
  <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow"><Zap size={14}/> THE FUTURE, IN YOUR HANDS</span><h1>Technology that<br/><em>moves you forward.</em></h1><p>Discover carefully selected gadgets, accessories and everyday tech essentials, all in one place.</p><div className="hero-actions"><Link className="btn btn-primary" to="/products">Explore products <ArrowRight size={18}/></Link><Link className="text-link" to="/products">View collection</Link></div><div className="hero-note"><span className="note-dot"/> New arrivals added regularly</div></div><div className="hero-visual"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1100&q=90" alt="Modern technology workspace"/><div className="floating-card"><span>TECH PICKS</span><strong>Made for your<br/>everyday.</strong></div></div></div></section>
  <section className="benefits"><div className="container benefits-grid"><div><Truck/><span><b>Reliable delivery</b><small>Across Bangladesh</small></span></div><div><ShieldCheck/><span><b>Secure shopping</b><small>Your account, protected</small></span></div><div><Headphones/><span><b>Friendly support</b><small>Here when you need us</small></span></div></div></section>
  <section className="section container"><div className="section-heading"><div><span className="eyebrow">CURATED FOR YOU</span><h2>Featured products<span>.</span></h2><p>Good technology. Thoughtful choices.</p></div><Link className="text-link" to="/products">Shop all products <ArrowRight size={17}/></Link></div>
   {loading?<div className="loading">Loading products...</div>:products.length?<div className="product-grid">{products.slice(0,8).map(p=><ProductCard key={p._id} product={p}/>)}</div>:<div className="empty-state"><h3>Your next favourite gadget is waiting.</h3><p>No products are available yet. Add products through your admin account.</p><Link className="btn btn-dark" to="/products">Browse shop</Link></div>}
  </section>
  <section className="promo"><div className="container promo-inner"><div><span className="eyebrow">MAKE EVERY DAY SMARTER</span><h2>Find the tech that<br/>fits your life.</h2></div><Link className="btn btn-light" to="/products">Discover the collection <ArrowRight size={18}/></Link></div></section>
 </>;
}
