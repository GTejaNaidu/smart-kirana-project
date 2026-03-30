"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import Button from '@/components/ui/Button';

interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove 
}: CartDrawerProps) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-background border-l border-border z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Your Cart</h2>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 hover:bg-muted rounded-xl transition-colors text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-muted-foreground/40" />
                  </div>
                  <h3 className="text-foreground font-bold text-lg">Your cart is empty</h3>
                  <p className="text-muted-foreground text-sm mt-1 max-w-[200px]">
                    Looks like you haven&apos;t added any products yet.
                  </p>
                  <Button variant="secondary" size="sm" className="mt-6" onClick={onClose}>
                    Start Shopping
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all group"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 rounded-xl bg-muted shrink-0 flex items-center justify-center text-muted-foreground font-bold overflow-hidden relative shadow-inner">
                      {item.image ? (
                        <Image 
                          src={item.image} 
                          alt={item.title} 
                          fill 
                          className="object-cover transition-opacity group-hover:opacity-90"
                          unoptimized // for external / mock images
                        />
                      ) : (
                        item.title[0]
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-sm font-bold text-foreground truncate pr-2 group-hover:text-primary transition-colors">{item.title}</h4>
                        <button 
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.title} from cart`}
                          className="p-1 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-primary text-sm font-extrabold mb-3">₹{item.price.toLocaleString()}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 bg-muted rounded-lg p-1 border border-border shadow-sm">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            aria-label="Decrease quantity"
                            className="p-1 hover:text-primary text-muted-foreground transition-colors focus-visible:text-primary"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-foreground">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1 hover:text-primary text-muted-foreground transition-colors focus-visible:text-primary"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <p className="text-foreground text-sm font-extrabold">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {items.length > 0 && (
              <div className="p-6 bg-muted/30 border-t border-border space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-foreground font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-emerald-500 font-extrabold uppercase text-[10px] tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full mt-0.5 border border-emerald-500/20">Free</span>
                  </div>
                  <div className="pt-4 flex justify-between items-baseline border-t border-border mt-2">
                    <span className="text-lg font-bold text-foreground">Total</span>
                    <span className="text-2xl font-black bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                      ₹{subtotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button 
                  variant="primary" 
                  className="w-full h-14 text-base font-bold shadow-xl shadow-primary/20 mt-4 group"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? (
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    <span className="flex items-center gap-2">
                      Proceed to Checkout
                    </span>
                  )}
                </Button>
                <p className="text-center text-[10px] text-muted-foreground font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Secure encrypted checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
