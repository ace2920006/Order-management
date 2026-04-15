export default function KpiCard({ label, value, tone = "default" }) {
  return (
    <div className={`card glass ${tone}`}>
      <div className="muted">{label}</div>
      <h2>{value}</h2>
    </div>
  );
}
