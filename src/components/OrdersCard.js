export default function OrdersCard({ today, pending, completed, total }) {
  const completionRate = total > 0 ? ((completed / total) * 100).toFixed(0) : 0;

  return (
    <div className="orders-card">
      <div className="card-header">
        <h3>Order Activity</h3>
        <span className="completion-badge">{completionRate}% Complete</span>
      </div>
      <div className="card-stats">
        <div className="stat-item">
          <p className="stat-label">Today</p>
          <strong className="stat-value">{today}</strong>
        </div>
        <div className="stat-item">
          <p className="stat-label">Pending</p>
          <strong className="stat-value pending">{pending}</strong>
        </div>
        <div className="stat-item">
          <p className="stat-label">Completed</p>
          <strong className="stat-value completed">{completed}</strong>
        </div>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${completionRate}%` }}
        ></div>
      </div>
    </div>
  );
}
