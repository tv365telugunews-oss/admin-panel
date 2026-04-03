export default function RevenueCard({ today, total, previousDay }) {
  const change = ((today - previousDay) / previousDay * 100).toFixed(1);
  const isPositive = change >= 0;

  return (
    <div className="revenue-card">
      <div className="card-header">
        <h3>Today's Revenue</h3>
        <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{change}%
        </span>
      </div>
      <div className="card-amount">
        <strong>₹{today?.toLocaleString() || '0'}</strong>
        <p className="subtitle">vs ₹{previousDay?.toLocaleString() || '0'} yesterday</p>
      </div>
      <div className="card-meta">
        <span>Monthly total: ₹{total?.toLocaleString() || '0'}</span>
      </div>
    </div>
  );
}
