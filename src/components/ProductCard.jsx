import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Heart, Star, Eye } from 'lucide-react';

const ProductCard = ({ product, index = 0, onQuickView }) => {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div
      className="product-card group relative bg-surface-card rounded-2xl overflow-hidden border border-border-subtle hover:border-accent/30 glass-card-hover animate-slide-up"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
      id={`product-card-${product.id}`}
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="px-3 py-1 bg-linear-to-r from-accent to-accent-light text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
            New
          </span>
        )}
        {product.stock < 10 && (
          <span className="px-3 py-1 bg-danger/20 text-danger text-[10px] font-bold uppercase tracking-widest rounded-full backdrop-blur-sm">
            Low Stock
          </span>
        )}
      </div>

      {/* Wishlist */}
      <button
        onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-surface/60 backdrop-blur-sm border border-border-subtle hover:border-accent/30 transition-all duration-300"
        id={`wishlist-btn-${product.id}`}
        aria-label="Add to wishlist"
      >
        <Heart
          size={16}
          className={`transition-all duration-300 ${liked ? 'fill-accent text-accent scale-110' : 'text-text-muted hover:text-accent'}`}
        />
      </button>

      {/* Image Container */}
      <div className="product-img-wrap relative h-64 sm:h-72 overflow-hidden rounded-t-2xl">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="spinner" />
          </div>
        )}
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-contain p-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 ease-out ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
          <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <button
              onClick={handleAddToCart}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                justAdded
                  ? 'bg-emerald text-surface'
                  : 'bg-accent hover:bg-accent-light text-white'
              }`}
              id={`add-to-cart-${product.id}`}
            >
              <ShoppingBag size={14} />
              {justAdded ? 'Added!' : 'Add to Cart'}
            </button>
            <button
              onClick={() => onQuickView && onQuickView(product)}
              className="p-2.5 rounded-xl bg-surface-card/80 backdrop-blur-sm border border-border-subtle hover:border-accent/30 text-text-secondary hover:text-accent transition-all duration-300"
              aria-label="Quick view"
            >
              <Eye size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-accent text-[10px] font-bold tracking-[0.2em] uppercase">
            {product.brand}
          </span>
          {product.rating > 0 && (
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-amber text-amber" />
              <span className="text-xs text-text-secondary font-medium">{product.rating}</span>
            </div>
          )}
        </div>
        <h3 className="font-display text-lg font-semibold text-text-primary mb-1 group-hover:text-accent transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-text-muted text-xs leading-relaxed line-clamp-2 mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="font-display text-xl font-bold text-text-primary">
            ${(product.price / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <span className="text-[10px] uppercase tracking-wider text-text-muted">
            {product.stock} in stock
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
