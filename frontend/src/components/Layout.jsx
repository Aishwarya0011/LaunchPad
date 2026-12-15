import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  ["/", "Dashboard"], ["/companies", "Companies"],
  ["/applications", "Applications"], ["/interviews", "Interviews"],
  ["/analytics", "Analytics"], ["/profile", "Profile"]
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate("/login");
  }
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">L</span><span>LaunchPad</span></div>
        <p className="nav-label">WORKSPACE</p>
        <nav>{links.map(([to, label]) =>
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <span className="nav-dot" />{label}
          </NavLink>
        )}</nav>
        <div className="sidebar-bottom">
          <div className="user-mini"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div><strong>{user?.name}</strong><small>{user?.email}</small></div></div>
          <button className="logout-button" onClick={handleLogout}>Log out</button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar"><span>PLACEMENT WORKSPACE</span><span className="topbar-user">Welcome, {user?.name?.split(" ")[0]}</span></header>
        <div className="page-content"><Outlet /></div>
      </main>
    </div>
  );
}
