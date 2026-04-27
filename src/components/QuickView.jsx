import React from 'react';
import { X, ShoppingBag, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const QuickView = ({ product, onClose }) => {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in" 
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative z-10 w-full max-w-4xl bg-surface-card rounded-3xl border border-border-subtle shadow-2xl overflow-hidden animate-scale-in flex flex-col md:flex-row">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-surface/60 backdrop-blur-md border border-border-subtle text-text-secondary hover:text-text-primary transition-all"
        >
          <X size={20} />
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 bg-linear-to-br from-surface-raised to-surface p-12 flex items-center justify-center relative">
          <div className="absolute inset-0 opacity-10">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent rounded-full blur-[100px]" />
          </div>
          <img 
            src={product.image} 
            alt={product.name} 
            className="relative z-10 w-full max-w-sm drop-shadow-2xl animate-float"
          />
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 overflow-y-auto max-h-[80vh] md:max-h-none">
          <div className="mb-6">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">{product.brand}</span>
            <h2 className="font-display text-3xl font-bold text-text-primary mt-1">{product.name}</h2>
            
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className={`${i < Math.floor(product.rating) ? 'fill-amber text-amber' : 'text-text-muted'}`} 
                  />
                ))}
                <span className="text-sm text-text-secondary ml-1 font-medium">{product.rating}</span>
              </div>
              <span className="text-text-muted">|</span>
              <span className="text-emerald text-xs font-bold uppercase tracking-widest">In Stock</span>
            </div>
          </div>

          <p className="text-text-secondary text-sm leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-[10px] text-text-muted uppercase tracking-widest block mb-1">Price</span>
              <span className="font-display text-3xl font-bold text-text-primary">
                ${(product.price / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-text-muted uppercase tracking-widest block mb-1">Availability</span>
              <span className="text-sm font-medium text-text-primary">{product.stock} units left</span>
            </div>
          </div>

          <button
            onClick={() => { addToCart(product); onClose(); }}
            className="w-full py-4 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 flex items-center justify-center gap-3 mb-8"
          >
            <ShoppingBag size={18} />
            Add to Cart
          </button>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border-subtle">
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-2 text-text-muted">
                <Shield size={16} />
              </div>
              <span className="text-[9px] uppercase tracking-widest text-text-muted font-bold block leading-tight">Authentic</span>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-2 text-text-muted">
                <Truck size={16} />
              </div>
              <span className="text-[9px] uppercase tracking-widest text-text-muted font-bold block leading-tight">Fast Ship</span>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-2 text-text-muted">
                <RotateCcw size={16} />
              </div>
              <span className="text-[9px] uppercase tracking-widest text-text-muted font-bold block leading-tight">Easy Return</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
