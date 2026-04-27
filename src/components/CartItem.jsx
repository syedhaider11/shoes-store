import React from 'react';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex flex-col sm:flex-row items-center py-6 border-b border-border-subtle gap-6 animate-fade-in" id={`cart-item-${item.id}`}>
      {/* Image */}
      <div className="w-24 h-24 shrink-0 bg-surface-card rounded-xl overflow-hidden border border-border-subtle">
        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
      </div>

      {/* Details */}
      <div className="flex-1 text-center sm:text-left">
        <span className="text-accent text-[10px] font-bold tracking-[0.2em] uppercase">{item.brand}</span>
        <h3 className="font-display text-lg font-semibold text-text-primary">{item.name}</h3>
        <p className="text-text-muted text-xs mt-0.5">{item.category}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-4">
        <div className="flex items-center border border-border-default rounded-xl overflow-hidden">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-2.5 hover:bg-surface-hover hover:text-accent transition-all duration-200"
            id={`qty-minus-${item.id}`}
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="w-10 text-center text-sm font-semibold font-display">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-2.5 hover:bg-surface-hover hover:text-accent transition-all duration-200"
            id={`qty-plus-${item.id}`}
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Price */}
        <p className="w-28 text-right font-display font-bold text-lg">
          ${((item.price * item.quantity) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>

        {/* Remove */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-all duration-200"
          id={`remove-item-${item.id}`}
          aria-label="Remove item"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
