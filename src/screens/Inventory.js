import { useMemo, useState } from 'react';
import { useAdminData } from '../context/AdminDataContext';

export default function Inventory() {
  const { products, updateStock } = useAdminData();
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editQuantity, setEditQuantity] = useState('');

  const stats = useMemo(() => {
    return {
      total: products.length,
      lowStock: products.filter(p => p.stock <= p.minStockThreshold && p.stock > 0).length,
      outOfStock: products.filter(p => p.stock === 0).length,
      totalValue: products.reduce((sum, p) => sum + (p.stock * (p.price || 0)), 0),
    };
  }, [products]);

  const rows = useMemo(() => {
    return products.filter((product) => {
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      let matchFilter = true;
      if (filter === 'low') matchFilter = product.stock <= product.minStockThreshold && product.stock > 0;
      if (filter === 'out') matchFilter = product.stock === 0;
      return matchSearch && matchFilter;
    });
  }, [products, filter, searchQuery]);

  const handleEditStock = (productId, currentStock) => {
    setEditingId(productId);
    setEditQuantity(currentStock.toString());
  };

  const handleSaveStock = (productId) => {
    const newStock = parseInt(editQuantity) || 0;
    if (newStock >= 0) {
      updateStock(productId, newStock);
      setEditingId(null);
      setEditQuantity('');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditQuantity('');
  };

  const handleAdjust = (productId, currentStock, change) => {
    const newStock = Math.max(0, currentStock + change);
    updateStock(productId, newStock);
  };

  return (
    <>
      <section className="page-header">
        <div>
          <p className="eyebrow">Inventory Management</p>
          <h2>Track stock levels and manage inventory</h2>
        </div>
      </section>

      <section className="stats-overview">
        <div className="stat-box">
          <span className="stat-number">{stats.total}</span>
          <span className="stat-label">Total Products</span>
        </div>
        <div className="stat-box highlight-pending">
          <span className="stat-number">{stats.lowStock}</span>
          <span className="stat-label">Low Stock</span>
        </div>
        <div className="stat-box highlight-delivery">
          <span className="stat-number">{stats.outOfStock}</span>
          <span className="stat-label">Out of Stock</span>
        </div>
        <div className="stat-box">
          <span className="stat-number">₹{(stats.totalValue / 100000).toFixed(1)}L</span>
          <span className="stat-label">Inventory Value</span>
        </div>
      </section>

      <section className="filter-panel">
        <div className="toolbar-row">
          <input
            type="text"
            placeholder="🔍 Search by product name or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-input"
          />
          <div className="segmented">
            <button
              className={filter === 'all' ? 'segment-active' : ''}
              onClick={() => setFilter('all')}
              type="button"
            >
              All ({products.length})
            </button>
            <button
              className={filter === 'low' ? 'segment-active' : ''}
              onClick={() => setFilter('low')}
              type="button"
            >
              Low ({stats.lowStock})
            </button>
            <button
              className={filter === 'out' ? 'segment-active' : ''}
              onClick={() => setFilter('out')}
              type="button"
            >
              Out ({stats.outOfStock})
            </button>
          </div>
        </div>
        <p className="filter-count">{rows.length} products</p>
      </section>

      <section className="table-section">
        <div className="table-wrap">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Current Stock</th>
                <th>Min Threshold</th>
                <th>Status</th>
                <th>Total Value</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((product) => {
                  const isEditing = editingId === product.id;
                  const status =
                    product.stock === 0
                      ? 'out-of-stock'
                      : product.stock <= product.minStockThreshold
                        ? 'low-stock'
                        : 'in-stock';
                  const statusLabel =
                    product.stock === 0
                      ? 'Out of Stock'
                      : product.stock <= product.minStockThreshold
                        ? 'Low Stock'
                        : 'In Stock';
                  const totalValue = product.stock * (product.price || 0);

                  return (
                    <tr key={product.id} className={`inventory-row ${status}`}>
                      <td>
                        <strong>{product.name}</strong>
                      </td>
                      <td>
                        <code>{product.sku}</code>
                      </td>
                      <td>{product.category}</td>
                      <td>
                        <span className="price">₹{product.price?.toLocaleString()}</span>
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            type="number"
                            value={editQuantity}
                            onChange={(e) => setEditQuantity(e.target.value)}
                            className="stock-input"
                            min="0"
                            autoFocus
                          />
                        ) : (
                          <strong className="stock-display">{product.stock}</strong>
                        )}
                      </td>
                      <td>{product.minStockThreshold}</td>
                      <td>
                        <span className={`status-indicator ${status}`}>
                          {statusLabel}
                        </span>
                      </td>
                      <td>
                        <span className="total-value">₹{totalValue.toLocaleString()}</span>
                      </td>
                      <td>
                        {isEditing ? (
                          <div className="edit-actions">
                            <button
                              type="button"
                              className="btn-save-small"
                              onClick={() => handleSaveStock(product.id)}
                            >
                              ✓
                            </button>
                            <button
                              type="button"
                              className="btn-cancel-small"
                              onClick={handleCancel}
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <div className="stock-controls">
                            <button
                              type="button"
                              className="btn-adjust minus"
                              onClick={() => handleAdjust(product.id, product.stock, -1)}
                              title="Decrease by 1"
                            >
                              −
                            </button>
                            <button
                              type="button"
                              className="btn-edit-stock"
                              onClick={() => handleEditStock(product.id, product.stock)}
                              title="Edit quantity"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn-adjust plus"
                              onClick={() => handleAdjust(product.id, product.stock, 1)}
                              title="Increase by 1"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="9" className="empty-state">
                    <p>No products found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
