import React, { useState, useEffect } from 'react';
import { X, Save, ImagePlus } from 'lucide-react';

const AdminProductForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    description: '',
    image: '',
    category: 'Lifestyle',
    stock: '',
    rating: 0,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({ ...initialData, price: (initialData.price / 100).toString() });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Math.round(parseFloat(formData.price) * 100),
      stock: parseInt(formData.stock) || 0,
      rating: parseFloat(formData.rating) || 0,
    });
    setFormData({ name: '', brand: '', price: '', description: '', image: '', category: 'Lifestyle', stock: '', rating: 0 });
  };

  const categories = ['Running', 'Basketball', 'Lifestyle', 'Training', 'Skateboarding'];
  const inputClass = "w-full bg-surface border border-border-default rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all";

  return (
    <form onSubmit={handleSubmit} className="bg-surface-card rounded-2xl p-8 border border-border-subtle animate-scale-in" id="admin-product-form">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-display text-2xl font-bold text-text-primary">
            {initialData ? 'Edit Product' : 'Add New Sneaker'}
          </h3>
          <p className="text-text-muted text-sm mt-1">Fill in the product details below</p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="p-2 rounded-xl hover:bg-surface-hover text-text-muted hover:text-text-primary transition-all"
            id="form-cancel-btn"
            aria-label="Close form"
          >
            <X size={22} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Product Name</label>
          <input required className={inputClass} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Air Max 90" id="input-name" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Brand</label>
          <input required className={inputClass} value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} placeholder="e.g. Nike" id="input-brand" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Price ($)</label>
          <input required type="number" step="0.01" className={inputClass} value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="129.99" id="input-price" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Category</label>
          <select className={inputClass} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} id="input-category">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Stock</label>
          <input required type="number" className={inputClass} value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} placeholder="50" id="input-stock" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Image URL</label>
          <div className="relative">
            <ImagePlus size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input required className={`${inputClass} pl-11`} value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} placeholder="/images/shoe-1.png" id="input-image" />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">Description</label>
          <textarea required className={`${inputClass} h-24 resize-none`} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Tell us about this sneaker..." id="input-description" />
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
          id="form-submit-btn"
        >
          <Save size={16} />
          {initialData ? 'Update Product' : 'Save Product'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3.5 rounded-xl border border-border-default text-text-secondary hover:bg-surface-hover hover:text-text-primary text-sm uppercase tracking-widest font-medium transition-all duration-300"
            id="form-cancel-secondary"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AdminProductForm;
