import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import RevenueCard from '../components/RevenueCard';
import OrdersCard from '../components/OrdersCard';
import RevenueChart from '../components/RevenueChart';
import OrdersTrendChart from '../components/OrdersTrendChart';
import { useAdminData } from '../context/AdminDataContext';

export default function Dashboard() {
  const { orders, stats } = useAdminData();
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())
    .slice(0, 4);

  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Store operations</p>
          <h2>Real-time dashboard for orders, inventory & customers</h2>
          <p className="hero-text">
            Monitor store performance with live metrics, revenue tracking, and order fulfillment rates.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" to="/orders">
              View all orders
            </Link>
            <Link className="secondary-action" to="/inventory">
              Check inventory
            </Link>
          </div>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Key metrics">
        <StatCard label="Today's orders" value={stats.todayOrders} subtitle="Live order intake" tone="violet" />
        <StatCard label="Pending dispatch" value={stats.pendingDispatch} subtitle="Needs picker/rider" tone="orange" />
        <StatCard label="Low stock alerts" value={stats.lowStock} subtitle="Restock required" tone="green" />
      </section>

      <section className="cards-grid">
        <RevenueCard 
          today={stats.todayRevenue} 
          previousDay={stats.yesterdayRevenue || 45000}
          total={stats.monthlyRevenue || 850000}
        />
        <OrdersCard 
          today={stats.todayOrders}
          pending={stats.pendingDispatch}
          completed={stats.todayOrders - stats.pendingDispatch}
          total={orders.length}
        />
      </section>

      <section className="charts-grid">
        <RevenueChart />
        <OrdersTrendChart />
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="panel-heading">
            <p className="eyebrow">Recent orders</p>
            <h3>Latest queue movement</h3>
          </div>
          <ul className="task-list">
            {recentOrders.map((order) => (
              <li key={order.id}>
                <strong>{order.id}</strong> {order.customerName} - Rs {order.total} - {order.status}
              </li>
            ))}
          </ul>
        </article>

        <article className="panel accent-panel">
          <div className="panel-heading">
            <p className="eyebrow">Quick links</p>
            <h3>Jump to sections</h3>
          </div>
          <div className="quick-links">
            <Link to="/orders" className="quick-link">📋 Order desk</Link>
            <Link to="/inventory" className="quick-link">📦 Inventory desk</Link>
            <Link to="/customers" className="quick-link">👥 Customer desk</Link>
          </div>
        </article>
      </section>
    </>
  );
}
