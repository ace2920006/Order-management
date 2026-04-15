import { useAsync } from "../hooks/useAsync";
import { api } from "../services/api";

export default function CustomerPage() {
  const { data, loading, error } = useAsync(() => api.getInventory(), []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <h2>Customer Interface</h2>
      <div className="order-grid">
        {(data || []).map((item) => (
          <div className="card glass" key={item._id}>
            <h4>{item.name}</h4>
            <p>SKU: {item.sku}</p>
            <p>Stock: {item.stock}</p>
            <button>Place Order</button>
          </div>
        ))}
      </div>
    </div>
  );
}
