import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { ArrowLeft, ShoppingBag, Shield, Truck, CreditCard } from 'lucide-react';

const Cart = () => {
  const { cart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center animate-slide-up">
          <div className="w-24 h-24 rounded-full bg-surface-card border border-border-subtle flex items-center justify-center mx-auto mb-8">
            <ShoppingBag size={40} className="text-text-muted" />
          </div>
          <h2 className="font-display text-3xl font-bold mb-3 text-text-primary">Your cart is empty</h2>
          <p className="text-text-muted mb-8 max-w-sm mx-auto">
            Looks like you haven't found your perfect pair yet. Browse our collection to find your next grail.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
            id="empty-cart-shop-btn"
          >
            Browse Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 md:pt-36 pb-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-12">
        <Link
          to="/"
          className="p-2.5 rounded-xl border border-border-default text-text-muted hover:text-accent hover:border-accent/30 transition-all duration-300"
          id="cart-back-btn"
          aria-label="Back to shop"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">Shopping Cart</h1>
          <p className="text-text-muted text-sm mt-1">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-surface-card rounded-2xl border border-border-subtle p-6">
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={clearCart}
              className="text-xs uppercase tracking-widest text-text-muted hover:text-danger transition-colors font-medium"
              id="clear-cart-btn"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-surface-card rounded-2xl border border-border-subtle p-8 sticky top-28">
            <h3 className="font-display text-xl font-bold text-text-primary mb-6">Order Summary</h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-text-secondary text-sm">
                <span>Subtotal</span>
                <span className="font-medium">${(cartTotal / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-text-secondary text-sm">
                <span>Shipping</span>
                <span className="text-emerald text-xs font-bold uppercase tracking-wider">Free</span>
              </div>
              <div className="flex justify-between text-text-secondary text-sm">
                <span>Tax (est.)</span>
                <span className="font-medium">${((cartTotal * 0.08) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="border-t border-border-subtle pt-4 flex justify-between">
                <span className="font-display font-bold text-lg text-text-primary">Total</span>
                <span className="font-display font-bold text-xl text-text-primary">
                  ${((cartTotal * 1.08) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <button
              className="w-full py-4 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 mb-4"
              onClick={() => alert('Checkout coming soon! This is a demo store.')}
              id="checkout-btn"
            >
              Checkout Securely
            </button>

            {/* Trust Signals */}
            <div className="space-y-3 pt-4 border-t border-border-subtle">
              <div className="flex items-center gap-3 text-text-muted">
                <Shield size={14} className="text-emerald" />
                <span className="text-[11px] uppercase tracking-wider">100% Secure Checkout</span>
              </div>
              <div className="flex items-center gap-3 text-text-muted">
                <Truck size={14} className="text-emerald" />
                <span className="text-[11px] uppercase tracking-wider">Free Shipping Over $150</span>
              </div>
              <div className="flex items-center gap-3 text-text-muted">
                <CreditCard size={14} className="text-emerald" />
                <span className="text-[11px] uppercase tracking-wider">All Major Cards Accepted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
