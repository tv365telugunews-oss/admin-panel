import { useState, useMemo } from 'react';
import { useAdminData } from '../context/AdminDataContext';

const initialFormData = {
  id: '',
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '',
  minStockThreshold: '',
  description: '',
};

export default function Products() {
  const { products } = useAdminData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return Array.from(cats);
  }, [products]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = categoryFilter === 'all' || product.category === categoryFilter;
      return matchSearch && matchCategory;
    });
  }, [products, searchQuery, categoryFilter]);

  const handleOpenForm = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setFormData({ ...product });
    } else {
      setEditingId(null);
      setFormData({ ...initialFormData, id: `PRD${Date.now()}` });
    }
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialFormData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      minStockThreshold: parseInt(formData.minStockThreshold),
    };

    // In a real app, this would send to backend
    // For now, we're using mock data
    if (editingId) {
      // Update existing product
      const index = products.findIndex(p => p.id === editingId);
      if (index !== -1) {
        products[index] = productData;
      }
    } else {
      // Add new product
      products.push(productData);
    }

    handleCloseForm();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products.splice(index, 1);
        // Force re-render
        setSearchQuery(searchQuery || ' ');
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <>
      <section className="page-header">
        <div>
          <p className="eyebrow">Product Management</p>
          <h2>Manage your product catalog</h2>
        </div>
      </section>

      <section className="product-toolbar">
        <div className="toolbar-row">
          <input
            type="text"
            placeholder="🔍 Search by product name or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-input"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="select-input"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button type="button" className="primary-action" onClick={() => handleOpenForm()}>
            + Add Product
          </button>
        </div>
        <p className="filter-count">{filteredProducts.length} products found</p>
      </section>

      {/* Product Grid */}
      <section className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <h3>{product.name}</h3>
                <span className="category-badge">{product.category}</span>
              </div>
              
              <div className="product-details">
                <div className="detail-row">
                  <span className="label">SKU:</span>
                  <span className="value">{product.sku}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Price:</span>
                  <span className="value price">₹{product.price?.toLocaleString() || '0'}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Stock:</span>
                  <span className={`value ${product.stock === 0 ? 'out-of-stock' : product.stock <= product.minStockThreshold ? 'low-stock' : 'in-stock'}`}>
                    {product.stock} units
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Min Threshold:</span>
                  <span className="value">{product.minStockThreshold}</span>
                </div>
              </div>

              {product.description && (
                <p className="product-description">{product.description}</p>
              )}

              <div className="product-actions">
                <button
                  type="button"
                  className="btn-edit"
                  onClick={() => handleOpenForm(product)}
                >
                  ✏️ Edit
                </button>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => handleDelete(product.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state full-width">
            <p>No products found</p>
          </div>
        )}
      </section>

      {/* Modal Form */}
      {showForm && (
        <div className="modal-overlay" onClick={handleCloseForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
              <button type="button" className="close-btn" onClick={handleCloseForm}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Organic Tomatoes"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>SKU *</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleInputChange}
                    placeholder="e.g., SKU-001"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="e.g., Vegetables"
                    list="categoryList"
                    required
                  />
                  <datalist id="categoryList">
                    {categories.map(cat => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Current Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Min Stock Threshold *</label>
                  <input
                    type="number"
                    name="minStockThreshold"
                    value={formData.minStockThreshold}
                    onChange={handleInputChange}
                    placeholder="10"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter product description..."
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={handleCloseForm}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  {editingId ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
