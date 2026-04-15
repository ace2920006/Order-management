import { Link, Outlet, useLocation } from "react-router-dom";

const nav = [
  { path: "/", label: "Dashboard" },
  { path: "/inventory", label: "Inventory" },
  { path: "/orders", label: "Orders" },
  { path: "/assistant", label: "Assistant" },
  { path: "/shop", label: "Customer" }
];

export default function Layout() {
  const location = useLocation();
  return (
    <div className="app-shell">
      <aside className="sidebar glass">
        <h1>Shuubh</h1>
        {nav.map((item) => (
          <Link key={item.path} to={item.path} className={location.pathname === item.path ? "active" : ""}>
            {item.label}
          </Link>
        ))}
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
