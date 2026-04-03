import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { day: 'Mon', orders: 24, completed: 20 },
  { day: 'Tue', orders: 19, completed: 18 },
  { day: 'Wed', orders: 32, completed: 28 },
  { day: 'Thu', orders: 28, completed: 25 },
  { day: 'Fri', orders: 42, completed: 38 },
  { day: 'Sat', orders: 48, completed: 42 },
  { day: 'Sun', orders: 38, completed: 35 },
];

export default function OrdersTrendChart() {
  return (
    <div className="chart-panel">
      <div className="chart-header">
        <h3>Order Fulfillment</h3>
        <p className="subtitle">Orders vs completed deliveries</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="day" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #475569',
              borderRadius: '8px',
              color: '#f1f5f9',
            }}
          />
          <Legend />
          <Bar dataKey="orders" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
