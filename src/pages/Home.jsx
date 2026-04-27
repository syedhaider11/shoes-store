import React, { useState, useEffect, useRef } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Zap, Shield, Truck, RotateCcw, ChevronDown, Sparkles, TrendingUp, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import QuickView from '../components/QuickView';

const Home = () => {
  const { products } = useProducts();
  const [filter, setFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(8);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const heroRef = useRef(null);

  const brands = ['All', ...new Set(products.map(p => p.brand))];
  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.brand === filter || p.category === filter);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  const stats = [
    { value: '500+', label: 'Exclusive Styles' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '100%', label: 'Authentic Guarantee' },
    { value: '24/7', label: 'Support' },
  ];

  const features = [
    { icon: <Zap size={22} />, title: 'Lightning Delivery', desc: 'Get your kicks in 2-3 business days' },
    { icon: <Shield size={22} />, title: '100% Authentic', desc: 'Every pair verified by our experts' },
    { icon: <Truck size={22} />, title: 'Free Shipping', desc: 'On all orders above $150' },
    { icon: <RotateCcw size={22} />, title: '30-Day Returns', desc: 'No questions asked, hassle-free' },
  ];

  const marqueeItems = ['NIKE', '✦', 'JORDAN', '✦', 'ADIDAS', '✦', 'PUMA', '✦', 'NEW BALANCE', '✦', 'CONVERSE', '✦', 'REEBOK', '✦', 'VANS', '✦'];

  return (
    <div className="pt-20 md:pt-24">
      {/* ═══════ HERO SECTION ═══════ */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center overflow-hidden noise-overlay"
        id="hero-section"
      >
        {/* Ambient Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-amber/8 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                <Sparkles size={14} className="text-accent" />
                <span className="text-xs uppercase tracking-widest font-semibold text-accent">New Collection 2026</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
                Walk the
                <br />
                <span className="gradient-text">Future.</span>
              </h1>

              <p className="text-text-secondary text-lg sm:text-xl max-w-lg leading-relaxed">
                Curated collection of the world's most coveted sneakers. Authentic, exclusive, and delivered to your doorstep.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/25 transform hover:scale-[1.02] transition-all duration-300 group"
                  id="hero-cta"
                >
                  Shop Collection
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#featured"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-border-default text-text-secondary hover:text-text-primary hover:border-accent/30 hover:bg-accent/5 font-medium text-sm uppercase tracking-widest transition-all duration-300"
                  id="hero-secondary-cta"
                >
                  Featured Drops
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <p className="font-display text-2xl font-bold text-text-primary">{stat.value}</p>
                    <p className="text-text-muted text-xs uppercase tracking-wider mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Hero Shoe */}
            <div className="relative flex items-center justify-center animate-fade-in">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-border-subtle opacity-30" />
                <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-accent/10" />
              </div>
              <img
                src="/images/shoe-3.png"
                alt="Featured Jordan Retro High sneaker"
                className="relative z-10 w-full max-w-lg drop-shadow-2xl animate-float"
                style={{ filter: 'drop-shadow(0 40px 80px rgba(255, 107, 53, 0.15))' }}
              />
              {/* Floating badges */}
              <div className="absolute top-10 right-10 glass-card rounded-2xl px-4 py-3 animate-bounce-subtle">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-emerald" />
                  <span className="text-xs font-semibold text-text-primary">Trending</span>
                </div>
              </div>
              <div className="absolute bottom-16 left-4 glass-card rounded-2xl px-4 py-3 animate-bounce-subtle" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-amber fill-amber" />
                  <span className="text-xs font-semibold text-text-primary">4.9 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
          <span className="text-[10px] uppercase tracking-widest text-text-muted">Scroll</span>
          <ChevronDown size={16} className="text-text-muted" />
        </div>
      </section>

      {/* ═══════ MARQUEE ═══════ */}
      <section className="py-6 border-y border-border-subtle overflow-hidden bg-surface-raised">
        <div className="marquee-track whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className={`inline-block mx-8 text-2xl font-display font-bold ${
                item === '✦' ? 'text-accent text-lg' : 'text-text-muted/30'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section className="py-24 md:py-32 border-b border-border-subtle" id="features-section">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-surface-card border border-border-subtle hover:border-accent/20 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  {f.icon}
                </div>
                <h3 className="font-display text-base font-semibold text-text-primary mb-1">{f.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FEATURED DROPS ═══════ */}
      <section className="py-24 md:py-32 relative" id="featured">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-accent text-xs uppercase tracking-[0.3em] font-semibold">Curated for you</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2">
                Featured <span className="gradient-text">Drops</span>
              </h2>
            </div>
            <a href="#collection" className="text-text-secondary hover:text-accent transition-colors text-sm uppercase tracking-widest font-medium flex items-center gap-2 mt-4 md:mt-0 group">
              View all
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {featuredProducts.map((product, i) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={i} 
                onQuickView={(p) => setQuickViewProduct(p)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ PROMO BANNER ═══════ */}
      <section className="py-24 md:py-32 relative overflow-hidden" id="promo-section">
        <div className="absolute inset-0 bg-linear-to-r from-accent/10 via-surface to-amber/10" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="bg-surface-card rounded-3xl p-8 sm:p-12 lg:p-20 border border-border-subtle overflow-hidden relative">
            <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-[80px]" />
            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs uppercase tracking-widest font-semibold mb-4">
                  <Zap size={12} />
                  Limited Time
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                  Get <span className="gradient-text">20% OFF</span> your first order
                </h2>
                <p className="text-text-secondary mb-6 max-w-md">
                  Sign up for our newsletter and receive an exclusive discount code for your first purchase.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 bg-surface border border-border-default rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-all"
                    id="promo-email-input"
                  />
                  <button
                    className="px-8 py-3.5 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 whitespace-nowrap"
                    id="promo-subscribe-btn"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <img
                  src="/images/shoe-1.png"
                  alt="Promotional shoe"
                  className="max-w-xs drop-shadow-2xl animate-float"
                  style={{ filter: 'drop-shadow(0 30px 60px rgba(255,107,53,0.2))' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FULL COLLECTION ═══════ */}
      <section className="py-24 md:py-32" id="collection">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <span className="text-accent text-xs uppercase tracking-[0.3em] font-semibold">Browse</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2">
              Our <span className="gradient-text">Collection</span>
            </h2>
            <p className="text-text-secondary mt-4 max-w-lg mx-auto">
              From court classics to street icons — find your perfect pair from our curated selection.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12" id="filter-bar">
            {brands.map(brand => (
              <button
                key={brand}
                onClick={() => setFilter(brand)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 border ${
                  filter === brand
                    ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20'
                    : 'border-border-default text-text-muted hover:text-text-primary hover:border-accent/30 hover:bg-accent/5'
                }`}
                id={`filter-${brand.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10 stagger-children">
            {filteredProducts.slice(0, visibleCount).map((product, i) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={i} 
                onQuickView={(p) => setQuickViewProduct(p)} 
              />
            ))}
          </div>

          {/* Load more */}
          {filteredProducts.length > visibleCount && (
            <div className="text-center mt-12">
              <button
                onClick={() => setVisibleCount(v => v + 4)}
                className="px-8 py-3.5 rounded-xl border border-border-default text-text-secondary hover:text-text-primary hover:border-accent/30 hover:bg-accent/5 text-sm uppercase tracking-widest font-medium transition-all duration-300"
                id="load-more-btn"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="bg-surface-raised border-t border-border-subtle py-24 px-6 md:px-12 lg:px-20" id="site-footer">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-accent to-amber flex items-center justify-center">
                  <span className="text-surface font-display font-black text-lg">S</span>
                </div>
                <span className="font-display text-xl font-bold">STEP<span className="text-accent">VAULT</span></span>
              </div>
              <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                Curating the world's most coveted sneakers for the discerning collector. Authentic. Exclusive. Delivered.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-4">Shop</h4>
              <ul className="space-y-3 text-sm text-text-muted">
                <li><a href="#collection" className="hover:text-text-primary transition-colors">All Sneakers</a></li>
                <li><a href="#featured" className="hover:text-text-primary transition-colors">Featured Drops</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Best Sellers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-4">Support</h4>
              <ul className="space-y-3 text-sm text-text-muted">
                <li><a href="#" className="hover:text-text-primary transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-4">Newsletter</h4>
              <p className="text-sm text-text-muted mb-4">Get early access to drops and exclusive deals.</p>
              <div className="flex">
                <input
                  className="flex-1 bg-surface border border-border-default rounded-l-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 transition-all"
                  placeholder="email@address.com"
                  id="footer-email-input"
                />
                <button className="bg-linear-to-r from-accent to-accent-light px-5 py-2.5 rounded-r-xl text-xs uppercase tracking-widest font-bold text-white hover:shadow-lg hover:shadow-accent/20 transition-all" id="footer-subscribe-btn">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[11px] text-text-muted uppercase tracking-[0.15em]">
              © 2026 STEPVAULT. All rights reserved.
            </p>
            <div className="flex gap-6 text-text-muted text-[11px] uppercase tracking-[0.15em]">
              <a href="#" className="hover:text-text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-text-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickView 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}
    </div>
  );
};

export default Home;
