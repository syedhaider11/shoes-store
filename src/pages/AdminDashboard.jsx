import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import AdminProductForm from '../components/AdminProductForm';
import { Edit, Trash2, PlusCircle, Package, TrendingUp, DollarSign, AlertTriangle, LayoutDashboard } from 'lucide-react';

const AdminDashboard = () => {
  const { isAdmin } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (!isAdmin) return <Navigate to="/login" />;

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const handleFormSubmit = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  // Dashboard Stats
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const lowStockCount = products.filter(p => p.stock < 10).length;
  const avgRating = (products.reduce((sum, p) => sum + p.rating, 0) / totalProducts).toFixed(1);

  const statCards = [
    { label: 'Total Products', value: totalProducts, icon: <Package size={20} />, color: 'text-accent' },
    { label: 'Inventory Value', value: `$${(totalValue / 100).toLocaleString()}`, icon: <DollarSign size={20} />, color: 'text-emerald' },
    { label: 'Low Stock Items', value: lowStockCount, icon: <AlertTriangle size={20} />, color: lowStockCount > 0 ? 'text-danger' : 'text-emerald' },
    { label: 'Avg Rating', value: avgRating, icon: <TrendingUp size={20} />, color: 'text-amber' },
  ];

  return (
    <div className="min-h-screen pt-32 md:pt-36 pb-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 animate-fade-in" id="admin-dashboard">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-muted text-sm">Manage your sneaker inventory</p>
          </div>
        </div>
        {!showForm && (
          <button
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-xs uppercase tracking-widest hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
            id="add-product-btn"
          >
            <PlusCircle size={16} />
            Add Product
          </button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="bg-surface-card rounded-2xl border border-border-subtle p-6 hover:border-accent/15 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-widest text-text-muted font-medium">{stat.label}</span>
              <div className={`${stat.color}`}>{stat.icon}</div>
            </div>
            <p className="font-display text-2xl font-bold text-text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      {showForm && (
        <div className="mb-10">
          <AdminProductForm
            onSubmit={handleFormSubmit}
            initialData={editingProduct}
            onCancel={() => { setShowForm(false); setEditingProduct(null); }}
          />
        </div>
      )}

      {/* Product Table */}
      <div className="bg-surface-card rounded-2xl border border-border-subtle overflow-hidden">
        <div className="p-6 border-b border-border-subtle">
          <h2 className="font-display text-lg font-semibold text-text-primary">All Products</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left" id="products-table">
            <thead className="bg-surface-raised text-text-muted text-xs uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Brand</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-center">Stock</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-surface-hover overflow-hidden border border-border-subtle shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
                      </div>
                      <div>
                        <span className="font-medium text-text-primary text-sm">{product.name}</span>
                        {product.isNew && (
                          <span className="ml-2 px-2 py-0.5 bg-accent/10 text-accent text-[9px] font-bold uppercase tracking-wider rounded-full">New</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-text-secondary text-sm">{product.brand}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-surface-hover rounded-full text-text-secondary text-xs font-medium">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-display font-semibold text-text-primary text-sm">
                    ${(product.price / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-medium text-sm ${product.stock < 10 ? 'text-danger' : 'text-emerald'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-all"
                        id={`edit-btn-${product.id}`}
                        aria-label={`Edit ${product.name}`}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-all"
                        id={`delete-btn-${product.id}`}
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
