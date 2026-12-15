import { useEffect, useState } from "react";
import { api } from "../api";
const statuses=["Applied","Assessment","Shortlisted","Interview","Selected","Rejected"];
export default function Analytics(){
 const [data,setData]=useState(null);const [error,setError]=useState("");
 useEffect(()=>{api("/dashboard/summary").then(setData).catch(e=>setError(e.message));},[]);
 if(error)return <div className="alert error">{error}</div>;if(!data)return <div className="loading">Loading analytics…</div>;
 const max=Math.max(1,...statuses.map(s=>data.statusCounts[s]||0));
 const selected=data.statusCounts.Selected||0;const interviewed=data.statusCounts.Interview||0;
 return <div><div className="page-heading"><div><p className="eyebrow">MEASURE YOUR MOMENTUM</p><h1>Analytics</h1><p className="muted">A simple view of your placement activity.</p></div></div>
 <div className="stats-grid"><div className="stat-card"><span>Total applications</span><strong>{data.totalApplications}</strong><small>All tracked applications</small></div><div className="stat-card"><span>Companies</span><strong>{data.totalCompanies}</strong><small>Companies in your list</small></div><div className="stat-card"><span>Selected</span><strong>{selected}</strong><small>Applications marked selected</small></div><div className="stat-card"><span>Interview stage</span><strong>{interviewed}</strong><small>Applications currently in interview</small></div></div>
 <section className="panel analytics-panel"><div className="section-heading"><div><p className="eyebrow">PIPELINE BREAKDOWN</p><h2>Applications by status</h2></div><span className="muted">Total: {data.totalApplications}</span></div>
 {statuses.map(s=><div className="analytics-row" key={s}><span>{s}</span><div className="bar-track"><div className={`bar-fill bar-${s.toLowerCase()}`} style={{width:`${((data.statusCounts[s]||0)/max)*100}%`}}/></div><strong>{data.statusCounts[s]||0}</strong></div>)}
 <p className="analytics-note">Counts reflect the latest status saved for each application. Update an application status to keep this view accurate.</p></section>
 </div>;
}
