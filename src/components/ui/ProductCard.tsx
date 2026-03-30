'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Wheat, Milk, Cookie, CupSoda, Sparkles, Eraser, ShoppingBag } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    category: string;
    price: number;
    rating: number;
    image?: string;
    demand?: 'high' | 'medium' | 'low';
  };
  onAddToCart: (id: string) => void;
}

const categoryStyles: Record<string, { gradient: string; icon: React.ElementType }> = {
  'Grains': { gradient: 'from-amber-500/20 to-yellow-500/20', icon: Wheat },
  'Dairy': { gradient: 'from-blue-500/20 to-cyan-500/20', icon: Milk },
  'Snacks': { gradient: 'from-orange-500/20 to-red-500/20', icon: Cookie },
  'Beverages': { gradient: 'from-green-500/20 to-teal-500/20', icon: CupSoda },
  'Personal Care': { gradient: 'from-pink-500/20 to-rose-500/20', icon: Sparkles },
  'Cleaning': { gradient: 'from-violet-500/20 to-purple-500/20', icon: Eraser },
};

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const style = categoryStyles[product.category] || { 
    gradient: 'from-indigo-500/20 to-violet-500/20', 
    icon: ShoppingBag 
  };
  
  const Icon = style.icon;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="p-0 overflow-hidden h-full flex flex-col group bg-card border-border hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-md">
        {/* Image / Placeholder Area */}
        <div className="aspect-square relative overflow-hidden bg-muted/30">
          <div className={cn('absolute inset-0 bg-gradient-to-br', style.gradient)} />
          
          <Badge variant="outline" className="absolute top-3 left-3 bg-background/60 backdrop-blur-md border-border text-[10px] uppercase tracking-wider font-bold shadow-sm">
            {product.category}
          </Badge>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Icon size={48} className="text-foreground opacity-10 group-hover:opacity-20 transition-opacity duration-300" />
          </div>

          {/* Images removed due to upstream 404 errors, relying on gradient fallback */}

          {/* High-demand indicator */}
          {product.demand === 'high' && (
            <div className="absolute top-3 right-3">
              <Badge variant="success" dot className="shadow-lg">
                Hot
              </Badge>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors" title={product.title}>
            {product.title}
          </h3>

          <div className="mt-1 flex items-center gap-1" aria-label={`Rating: ${product.rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={10}
                aria-hidden="true"
                className={cn(
                  star <= Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted'
                )}
              />
            ))}
            <span className="text-[10px] text-muted-foreground ml-1 font-medium">{product.rating}</span>
          </div>

          <div className="mt-auto pt-4 flex items-center justify-between">
            <div className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              {formatCurrency(product.price)}
            </div>
            
            <Button
              variant="primary"
              size="sm"
              aria-label={`Add ${product.title} to cart`}
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation();
                onAddToCart(product.id);
              }}
              className="rounded-xl shadow-lg shadow-indigo-500/20"
            >
              <ShoppingCart size={16} aria-hidden="true" />
              <span className="hidden sm:inline ml-1 font-semibold">Add</span>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
