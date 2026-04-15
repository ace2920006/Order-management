import { useMemo, useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { api } from "../services/api";

const tabs = ["all", "whatsapp", "email", "manual"];

export default function OrdersPage() {
  const { data, loading, error } = useAsync(() => api.getOrders(), []);
  const [tab, setTab] = useState("all");

  const orders = useMemo(() => {
    if (!data) return [];
    if (tab === "all") return data;
    return data.filter((item) => item.source === tab);
  }, [data, tab]);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <h2>Orders Panel</h2>
      <div className="tabs">
        {tabs.map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="order-grid">
        {orders.map((order) => (
          <div className="card glass" key={order._id}>
            <h4>{order.customer?.name}</h4>
            <p>Source: {order.source}</p>
            <p>Status: {order.status}</p>
            <p>Total: {order.total}</p>
            <pre>{JSON.stringify(order.items, null, 2)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
