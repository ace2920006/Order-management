import { useMemo, useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { api } from "../services/api";

export default function InventoryPage() {
  const { data, loading, error } = useAsync(() => api.getInventory(), []);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return (data || []).filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase()));
  }, [data, search]);

  if (loading) return <p>Loading inventory...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <h2>Inventory</h2>
      <input placeholder="Search by name or SKU" value={search} onChange={(e) => setSearch(e.target.value)} className="input" />
      <table className="table glass">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => {
            const low = item.stock <= item.lowStockThreshold;
            return (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.sku}</td>
                <td>{item.stock}</td>
                <td><span className={low ? "badge red" : "badge green"}>{low ? "Low" : "Healthy"}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
