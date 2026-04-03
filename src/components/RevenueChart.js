import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { day: 'Mon', revenue: 4200, expenses: 2400 },
  { day: 'Tue', revenue: 3800, expenses: 2210 },
  { day: 'Wed', revenue: 5200, expenses: 2290 },
  { day: 'Thu', revenue: 4800, expenses: 2000 },
  { day: 'Fri', revenue: 6300, expenses: 2181 },
  { day: 'Sat', revenue: 7200, expenses: 2500 },
  { day: 'Sun', revenue: 5800, expenses: 2100 },
];

export default function RevenueChart() {
  return (
    <div className="chart-panel">
      <div className="chart-header">
        <h3>Revenue Trend</h3>
        <p className="subtitle">Last 7 days performance</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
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
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 5 }}
            activeDot={{ r: 7 }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ fill: '#ef4444', r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
