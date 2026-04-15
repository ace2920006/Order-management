import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { useAsync } from "../hooks/useAsync";
import { api } from "../services/api";
import KpiCard from "../components/KpiCard";
import { currency } from "../utils/format";

export default function DashboardPage() {
  const { data, loading, error } = useAsync(() => api.getDashboardMetrics(), []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error">{error}</p>;

  const trendData = (data.recentOrders || []).map((order, idx) => ({
    name: `O${idx + 1}`,
    total: order.total
  }));

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <div className="grid-3">
        <KpiCard label="Revenue" value={currency(data.revenue)} />
        <KpiCard label="Orders" value={data.totalOrders} />
        <KpiCard label="Low Stock Alerts" value={data.lowStockCount} tone="danger" />
      </div>
      <div className="grid-2">
        <div className="card glass">
          <h3>Sales Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card glass">
          <h3>Alerts</h3>
          <ul>
            {data.lowStockCount ? <li>{data.lowStockCount} products are below threshold</li> : <li>No low stock alerts</li>}
            {(data.recentOrders || []).slice(0, 3).map((item) => (
              <li key={item._id}>New order from {item.source}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
