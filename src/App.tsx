/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { ShoppingCart, X, Trash2, ChevronRight, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem } from './types';
import { ProductCard } from './components/ProductCard';
import { Hero } from './components/Hero';
import { SearchBar } from './components/SearchBar';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Shark Cruiser',
    price: 4.99,
    image: 'https://picsum.photos/seed/shark/400/300',
    category: 'Sea Speeders'
  },
  {
    id: '2',
    name: 'Baja Truck',
    price: 4.99,
    image: 'https://picsum.photos/seed/baja/400/300',
    category: 'Off-Road'
  },
  {
    id: '3',
    name: 'Twin Mill',
    price: 4.99,
    image: 'https://picsum.photos/seed/twin/400/300',
    category: 'Originals'
  },
  {
    id: '4',
    name: 'Rip Rod',
    price: 4.99,
    image: 'https://picsum.photos/seed/riprod/400/300',
    category: 'Exotics'
  },
  {
    id: '5',
    name: 'Fast Fish',
    price: 4.99,
    image: 'https://picsum.photos/seed/fish/400/300',
    category: 'Muscle'
  },
  {
    id: '6',
    name: 'Bone Shaker',
    price: 5.99,
    image: 'https://picsum.photos/seed/bone/400/300',
    category: 'Legends'
  },
  {
    id: '7',
    name: 'Deora II',
    price: 4.99,
    image: 'https://picsum.photos/seed/deora/400/300',
    category: 'Surf'
  },
  {
    id: '8',
    name: 'Rodger Dodger',
    price: 5.49,
    image: 'https://picsum.photos/seed/rodger/400/300',
    category: 'Muscle'
  }
];

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = useMemo(() => 
    cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
  [cart]);

  const cartCount = useMemo(() => 
    cart.reduce((sum, item) => sum + item.quantity, 0),
  [cart]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-[#0033A0] border-b-4 border-[#FFD700] sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="font-display text-3xl tracking-tighter text-white italic">
              VELOCITY<span className="text-[#FFD700]">VAULT</span>
            </h1>
            <div className="hidden md:flex items-center gap-6 font-display text-xs uppercase tracking-widest">
              <a href="#" className="hover:text-[#FFD700] transition-colors">New Releases</a>
              <a href="#" className="hover:text-[#FFD700] transition-colors">Collections</a>
              <a href="#" className="hover:text-[#FFD700] transition-colors">Exclusives</a>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF4500] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0033A0]">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Dynamic Search */}
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 pb-20">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <ProductCard 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 opacity-40">
            <p className="font-display text-2xl uppercase tracking-widest">No cars found in the vault</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#002266] border-t-4 border-[#FFD700] py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-xl mb-6">VELOCITY VAULT</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              The ultimate destination for die-cast enthusiasts. We source the rarest and most sought-after models from around the globe.
            </p>
          </div>
          <div>
            <h4 className="font-display text-xs uppercase tracking-widest mb-6 text-[#FFD700]">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xs uppercase tracking-widest mb-6 text-[#FFD700]">Newsletter</h4>
            <p className="text-sm text-white/60 mb-4">Get notified about limited edition drops.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border border-white/20 rounded px-4 py-2 flex-1 text-sm focus:outline-none focus:border-[#FFD700]"
              />
              <button className="bg-[#FFD700] text-[#0033A0] px-4 py-2 rounded font-bold text-xs uppercase">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-[10px] uppercase tracking-widest text-white/40">
          © 2026 Velocity Vault. Not affiliated with Mattel Inc.
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#0033A0] border-l-4 border-[#FFD700] z-50 flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="font-display text-2xl flex items-center gap-3">
                  <ShoppingCart /> YOUR HAUL
                </h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                    <ShoppingCart size={64} />
                    <p className="font-display uppercase tracking-widest">Your garage is empty</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                      <div className="w-20 h-20 bg-white rounded-lg p-2 flex items-center justify-center">
                        <img src={item.image} alt={item.name} className="w-full h-auto object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-sm mb-1">{item.name}</h3>
                        <p className="text-[#FFD700] font-bold">${item.price.toFixed(2)}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-white/60">Qty: {item.quantity}</span>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-[#002266] space-y-4">
                  <div className="flex items-center justify-between font-display text-xl">
                    <span>TOTAL</span>
                    <span className="text-[#FFD700]">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="hot-wheels-btn w-full py-4 text-lg flex items-center justify-center gap-3">
                    CHECKOUT <ChevronRight />
                  </button>
                  <p className="text-[10px] text-center text-white/40 uppercase tracking-widest">
                    Free shipping on orders over $50
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
