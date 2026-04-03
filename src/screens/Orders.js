import { useMemo, useState } from 'react';
import { useAdminData } from '../context/AdminDataContext';

const statusProgression = {
  pending: 'confirmed',
  confirmed: 'packed',
  packed: 'out_for_delivery',
  out_for_delivery: 'delivered',
  delivered: 'delivered',
};

const statusColors = {
  pending: { bg: '#fef3c7', color: '#92400e', label: 'Pending Confirmation' },
  confirmed: { bg: '#dbeafe', color: '#0c4a6e', label: 'Confirmed' },
  packed: { bg: '#c7d2fe', color: '#312e81', label: 'Packed' },
  out_for_delivery: { bg: '#fce7f3', color: '#831843', label: 'Out for Delivery' },
  delivered: { bg: '#dcfce7', color: '#166534', label: 'Delivered' },
};

export default function Orders() {
  const { orders, updateOrderStatus } = useAdminData();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const stats = useMemo(() => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      confirmed: orders.filter(o => o.status === 'confirmed').length,
      packed: orders.filter(o => o.status === 'packed').length,
      outForDelivery: orders.filter(o => o.status === 'out_for_delivery').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchQuery =
        order.id.toLowerCase().includes(query.toLowerCase()) ||
        order.customerName.toLowerCase().includes(query.toLowerCase()) ||
        order.customerPhone.includes(query);
      const matchStatus = statusFilter === 'all' || order.status === statusFilter;
      return matchQuery && matchStatus;
    });
  }, [orders, query, statusFilter]);

  return (
    <>
      <section className="page-header">
        <div>
          <p className="eyebrow">Order Management</p>
          <h2>Track all orders and manage fulfillment</h2>
        </div>
      </section>

      <section className="stats-overview">
        <div className="stat-box">
          <span className="stat-number">{stats.total}</span>
          <span className="stat-label">Total Orders</span>
        </div>
        <div className="stat-box highlight-pending">
          <span className="stat-number">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-box highlight-confirmed">
          <span className="stat-number">{stats.confirmed}</span>
          <span className="stat-label">Confirmed</span>
        </div>
        <div className="stat-box highlight-packed">
          <span className="stat-number">{stats.packed}</span>
          <span className="stat-label">Packed</span>
        </div>
        <div className="stat-box highlight-delivery">
          <span className="stat-number">{stats.outForDelivery}</span>
          <span className="stat-label">Out for Delivery</span>
        </div>
        <div className="stat-box highlight-delivered">
          <span className="stat-number">{stats.delivered}</span>
          <span className="stat-label">Delivered</span>
        </div>
      </section>

      <section className="filter-panel">
        <div className="toolbar-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-input"
            placeholder="🔍 Search by order ID, customer, or phone..."
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select-input"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="packed">Packed</option>
            <option value="out_for_delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
        <p className="filter-count">{filteredOrders.length} orders found</p>
      </section>

      <section className="table-section">
        <div className="table-wrap">
          <table className="data-table orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Placed</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="order-row">
                    <td>
                      <strong className="order-id">{order.id}</strong>
                    </td>
                    <td>
                      <div className="customer-info">
                        <strong>{order.customerName}</strong>
                        <small>{order.customerPhone}</small>
                      </div>
                    </td>
                    <td>
                      <span className="item-count">{order.items?.length || '—'}</span>
                    </td>
                    <td>
                      <strong className="amount">₹{order.total?.toLocaleString()}</strong>
                    </td>
                    <td>
                      <span
                        className="status-badge"
                        style={{
                          backgroundColor: statusColors[order.status].bg,
                          color: statusColors[order.status].color,
                        }}
                      >
                        {statusColors[order.status].label}
                      </span>
                    </td>
                    <td>
                      <small>{new Date(order.placedAt).toLocaleDateString()}</small>
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`action-btn ${order.status === 'delivered' ? 'disabled' : ''}`}
                        disabled={order.status === 'delivered'}
                        onClick={() => updateOrderStatus(order.id, statusProgression[order.status])}
                        title={order.status === 'delivered' ? 'Order delivered' : 'Move to next status'}
                      >
                        {order.status === 'delivered' ? '✓ Done' : '→ Next'}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-state">
                    <p>No orders found</p>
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
