import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function money(value){return `৳${Number(value || 0).toLocaleString('en-BD')}`;}
export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const image = product.image || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&q=85';
  return <article className="product-card"><Link to={`/products/${product._id}`} className="product-image"><img src={image} alt={product.name} onError={(e)=>{e.currentTarget.src='https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&q=85'}}/><span className="image-arrow"><ArrowUpRight size={17}/></span></Link><div className="product-info"><span className="product-brand">{product.brand || 'TechZone'}</span><Link to={`/products/${product._id}`} className="product-name">{product.name}</Link><div className="product-bottom"><strong>{money(product.price)}</strong><button className="add-cart" onClick={()=>addToCart(product)} aria-label="Add to cart"><ShoppingCart size={17}/></button></div></div></article>;
}
