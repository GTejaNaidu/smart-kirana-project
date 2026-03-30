'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ShoppingCart } from 'lucide-react';

// Shared components
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Skeleton from '@/components/ui/Skeleton';
import Button from '@/components/ui/Button';
import { useToasts } from '@/providers/ToastProvider';
import { products } from '@/lib/data';

// Custom components
import ProductCard from '@/components/ui/ProductCard';
import CartDrawer from '@/components/ui/CartDrawer';

interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

const categories = ['All', 'Grains', 'Dairy', 'Snacks', 'Beverages', 'Personal Care', 'Cleaning'];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addToast } = useToasts();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    // Artificial loading for feel
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const handleAddToCart = useCallback((id: string): void => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) => 
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { 
        id: product.id, 
        title: product.title, 
        price: product.price, 
        quantity: 1, 
        image: product.image 
      }];
    });
    
    addToast(`Added ${product.title} to cart!`, 'success');
  }, [addToast]);

  const handleUpdateQuantity = useCallback((id: string, quantity: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleClearFilters = useCallback(
    (): void => {
      setSearchQuery('');
      setActiveCategory('All');
    },
    []
  );

  const handleClearSearch = useCallback(
    (): void => {
      setSearchQuery('');
    },
    []
  );

  const handleCategoryClick = useCallback(
    (cat: string): void => {
      setActiveCategory(cat);
    },
    []
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Page header & Filter bar */}
        <div className="bg-[#18181B] border-b border-white/10 sticky top-16 z-40 px-6 py-4 shadow-xl">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            
            {/* Search Input */}
            <div className="relative flex-1 w-full max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Category horizontal list */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none flex-1 max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  aria-label={`Filter by ${cat}`}
                  aria-pressed={cat === activeCategory}
                  className={
                    cat === activeCategory
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 shadow-lg shadow-indigo-500/20'
                      : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 rounded-full px-4 py-1.5 text-sm whitespace-nowrap shrink-0 transition-all'
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-white">
              {activeCategory === 'All' ? 'Our Selection' : activeCategory}
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({filteredProducts.length} items)
              </span>
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading-skeletons"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} variant="card" />
                ))}
              </motion.div>
            ) : filteredProducts.length === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24 bg-white/5 rounded-3xl border border-dashed border-white/10"
              >
                <div className="text-6xl mb-6 flex justify-center">
                  <div className="bg-white/5 p-6 rounded-full">🔍</div>
                </div>
                <h3 className="text-xl font-semibold text-white">No products found</h3>
                <p className="text-gray-400 mt-2 text-sm max-w-xs mx-auto">
                  Try adjusting your search terms or selecting a different category.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                  <Button
                    variant="secondary"
                    onClick={handleClearFilters}
                    aria-label="Clear all filters"
                  >
                    Clear all filters
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="product-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Cart FAB */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 100 }}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCartOpen(true)}
            aria-label={`View cart — ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="fixed bottom-8 right-8 z-[100] bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-2xl p-4 shadow-2xl flex items-center gap-3 border border-white/20 group cursor-pointer"
          >
            <div className="relative">
              <ShoppingCart size={24} />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            </div>
            <div className="flex flex-col items-start leading-none pr-1">
              <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Cart</span>
              <span className="font-bold text-lg">{cartCount}</span>
            </div>
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-bold text-sm">
              →
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveItem}
      />

      <Footer />
    </div>
  );
}
