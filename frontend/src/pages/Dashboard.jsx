import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

const statuses = ["Applied", "Assessment", "Shortlisted", "Interview", "Selected", "Rejected"];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/dashboard/summary").then(setData).catch(e => setError(e.message)); }, []);
  if (error) return <div className="alert error">{error}</div>;
  if (!data) return <div className="loading">Loading your dashboard…</div>;
  const cards = [
    ["Companies tracked", data.totalCompanies, "Across your placement search"],
    ["Applications", data.totalApplications, "Opportunities you're pursuing"],
    ["Shortlisted", data.statusCounts.Shortlisted || 0, "Moving to the next stage"],
    ["Selected", data.statusCounts.Selected || 0, "Offers received"]
  ];
  return <div>
    <div className="page-heading"><div><p className="eyebrow">YOUR OVERVIEW</p><h1>Dashboard</h1><p className="muted">A snapshot of your placement journey.</p></div><Link className="button primary" to="/applications">+ Add application</Link></div>
    <div className="stats-grid">{cards.map(([label, value, note]) => <div className="stat-card" key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
    <div className="dashboard-grid">
      <section className="panel"><div className="section-heading"><div><p className="eyebrow">APPLICATION PIPELINE</p><h2>Application status</h2></div><Link to="/analytics">View analytics →</Link></div>
        <div className="status-list">{statuses.map(status => <div className="status-row" key={status}><span>{status}</span><div className="bar-track"><div className={`bar-fill bar-${status.toLowerCase()}`} style={{width: `${data.totalApplications ? (data.statusCounts[status] / data.totalApplications) * 100 : 0}%`}}/></div><strong>{data.statusCounts[status] || 0}</strong></div>)}</div>
      </section>
      <section className="panel"><div className="section-heading"><div><p className="eyebrow">WHAT'S NEXT</p><h2>Upcoming interviews</h2></div><Link to="/interviews">View all →</Link></div>
        {data.upcomingInterviews.length ? <div className="upcoming-list">{data.upcomingInterviews.map(item => <div className="upcoming-item" key={item._id}><div className="date-chip">{new Date(item.date).toLocaleDateString("en-IN",{day:"2-digit",month:"short"})}</div><div><strong>{item.companyName}</strong><small>{item.role} · {item.round}</small></div></div>)}</div> : <div className="empty-state"><span className="empty-icon">◷</span><strong>No upcoming interviews</strong><p>Scheduled interviews will appear here.</p><Link to="/interviews">Schedule an interview</Link></div>}
      </section>
    </div>
    <div className="tip-banner"><div><strong>Small steps add up.</strong><p>Keep your applications updated so you always know where you stand.</p></div><Link to="/companies">Manage companies →</Link></div>
  </div>;
}
