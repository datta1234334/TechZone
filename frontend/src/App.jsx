import { BrowserRouter,Routes,Route,Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';import Footer from './components/Footer';
import Home from './pages/Home';import Products from './pages/Products';import ProductDetails from './pages/ProductDetails';import Auth from './pages/Auth';import Cart from './pages/Cart';import Checkout from './pages/Checkout';import Orders from './pages/Orders';import Admin from './pages/Admin';
import { useStore } from './context/StoreContext';
function Protected({children,admin=false}){const {user}=useStore();if(!user)return <Navigate to="/login" replace/>;if(admin&&user.role!=='admin')return <Navigate to="/" replace/>;return children;}
function Layout(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/products" element={<Products/>}/><Route path="/products/:id" element={<ProductDetails/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Protected><Checkout/></Protected>}/><Route path="/orders" element={<Protected><Orders/></Protected>}/><Route path="/admin" element={<Protected admin><Admin/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><Footer/></>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
