import { useState, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Categories from './pages/Categories.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import NotFound from './pages/NotFound.jsx';

// Keys used for storing frontend demo data in browser localStorage
const STORAGE_KEYS = {
  cart: 'shopease_cart',
  users: 'shopease_users',
  currentUser: 'shopease_current_user',
  lastOrder: 'shopease_last_order',
};

// Pre-seeded demo user so anyone can test Login right away
const DEFAULT_USERS = [
  {
    name: 'Demo Shopper',
    email: 'demo@shopease.com',
    password: 'shopease123',
  },
];

// Helper to safely parse JSON from localStorage
function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  // 1. State lifted to App so Navbar, Products, Cart, and Checkout share the same data
  const [cart, setCart] = useState(() => loadFromStorage(STORAGE_KEYS.cart, []));
  const [users, setUsers] = useState(() => loadFromStorage(STORAGE_KEYS.users, DEFAULT_USERS));
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.currentUser, null)
  );
  const [lastOrder, setLastOrder] = useState(() =>
    loadFromStorage(STORAGE_KEYS.lastOrder, null)
  );
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  // 2. Persist state changes to localStorage using useEffect
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.currentUser);
    }
  }, [currentUser]);

  useEffect(() => {
    if (lastOrder) {
      localStorage.setItem(STORAGE_KEYS.lastOrder, JSON.stringify(lastOrder));
    }
  }, [lastOrder]);

  // Clean up any pending toast timer when App unmounts
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Toast helper
  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2800);
  };

  // Cart Handlers
  const handleAddToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" to your cart`);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: Math.min(20, newQuantity) } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    showToast('Item removed from cart');
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Cart cleared');
  };

  // Auth Handlers (localStorage demo only)
  const handleLogin = (email, password) => {
    const matchedUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!matchedUser) {
      return {
        success: false,
        error: 'No account found with that email. Please register first or use the demo account.',
      };
    }
    if (matchedUser.password !== password) {
      return {
        success: false,
        error: 'Incorrect password. Please try again.',
      };
    }
    setCurrentUser({ name: matchedUser.name, email: matchedUser.email });
    showToast(`Welcome back, ${matchedUser.name}!`);
    return { success: true };
  };

  const handleRegister = ({ name, email, password }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return {
        success: false,
        error: 'An account with this email already exists. Please sign in instead.',
      };
    }
    const newUser = { name, email, password };
    setUsers((prevUsers) => [...prevUsers, newUser]);
    setCurrentUser({ name: newUser.name, email: newUser.email });
    showToast(`Account created! Welcome, ${name}.`);
    return { success: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast('You have been signed out');
  };

  // Checkout Handler
  const handlePlaceOrder = (order) => {
    setLastOrder(order);
    setCart([]);
    showToast(`Order ${order.orderId} confirmed (simulated)!`);
  };

  // Total item count displayed on the Navbar cart badge
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <ScrollToTop />

      <Navbar
        cartCount={cartCount}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
          <Route
            path="/products"
            element={<Products onAddToCart={handleAddToCart} />}
          />
          <Route path="/categories" element={<Categories />} />
          <Route
            path="/products/:id"
            element={<ProductDetails onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route
            path="/register"
            element={<Register onRegister={handleRegister} />}
          />
          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                currentUser={currentUser}
                onPlaceOrder={handlePlaceOrder}
              />
            }
          />
          <Route
            path="/order-confirmation"
            element={<OrderConfirmation lastOrder={lastOrder} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}

export default App;
