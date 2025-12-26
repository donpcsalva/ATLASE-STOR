
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import LivePurchaseNotification from './components/LivePurchaseNotification';
import { CartItem, Product } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size) 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
  };

  const handleProductView = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 5);
    });
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen relative">
        <Navbar cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage recentlyViewed={recentlyViewed} />} />
            <Route path="/product/:id" element={<ProductPage onAddToCart={addToCart} onProductView={handleProductView} />} />
          </Routes>
        </main>
        
        <LivePurchaseNotification />

        {/* Floating WhatsApp FAB */}
        <a 
          href="https://wa.me/212679089461" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 left-6 z-50 group flex items-center"
        >
          <div className="absolute left-12 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none translate-x-4 group-hover:translate-x-0 transform duration-300 shadow-xl">
             Besoin d'aide? +212 679-089461
          </div>
          <div className="bg-emerald-500 text-white p-4 rounded-full shadow-[0_10px_30px_rgba(16,185,129,0.5)] hover:bg-emerald-600 transition transform hover:scale-110 active:scale-95 animate-float">
             <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" alt="WhatsApp" className="h-8 w-8 invert" />
             <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-600"></span>
             </span>
          </div>
        </a>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
