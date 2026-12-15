import { useEffect, useState } from "react";
import { api } from "../api";
import Modal from "../components/Modal";
import Field from "../components/Field";

const statuses = ["Applied", "Assessment", "Shortlisted", "Interview", "Selected", "Rejected"];
const blank = { company: "", role: "", status: "Applied", appliedDate: new Date().toISOString().slice(0,10), notes: "" };

export default function Applications() {
  const [rows,setRows] = useState([]); const [companies,setCompanies] = useState([]);
  const [form,setForm] = useState(blank); const [editing,setEditing] = useState(null);
  const [open,setOpen] = useState(false); const [filter,setFilter] = useState("All");
  const [query,setQuery] = useState(""); const [error,setError] = useState("");
  async function load() { try { const [a,c] = await Promise.all([api("/applications"),api("/companies")]); setRows(a); setCompanies(c); } catch(e) { setError(e.message); } }
  useEffect(()=>{load();},[]);
  function add() { setEditing(null); setForm(blank); setOpen(true); }
  function edit(row) { setEditing(row._id); setForm({company:row.company?._id || "",role:row.role,status:row.status,appliedDate:row.appliedDate?.slice(0,10) || "",notes:row.notes || ""}); setOpen(true); }
  async function submit(e) { e.preventDefault(); setError(""); try { await api(editing?`/applications/${editing}`:"/applications",{method:editing?"PUT":"POST",body:JSON.stringify(form)}); setOpen(false); await load(); } catch(err) {setError(err.message);} }
  async function remove(id) { if(!window.confirm("Delete this application?")) return; try { await api(`/applications/${id}`,{method:"DELETE"}); await load(); } catch(e){setError(e.message);} }
  const visible = rows.filter(r => (filter==="All" || r.status===filter) && `${r.role} ${r.company?.name || ""}`.toLowerCase().includes(query.toLowerCase()));
  return <div>
    <div className="page-heading"><div><p className="eyebrow">OPPORTUNITY TRACKER</p><h1>Applications</h1><p className="muted">Track every role from application to outcome.</p></div><button className="button primary" onClick={add}>+ Add application</button></div>
    {error && <div className="alert error">{error}</div>}
    <div className="toolbar wrap"><input className="search-input" placeholder="Search role or company…" value={query} onChange={e=>setQuery(e.target.value)}/><select className="filter-select" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option>{statuses.map(s=><option key={s}>{s}</option>)}</select><span className="muted">{visible.length} results</span></div>
    <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>APPLIED ON</th><th>STATUS</th><th>NOTES</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(row=><tr key={row._id}><td><strong>{row.company?.name || "Company removed"}</strong><small>{row.role}</small></td><td>{row.appliedDate?new Date(row.appliedDate).toLocaleDateString("en-IN"):"—"}</td><td><span className={`status-pill status-${row.status.toLowerCase()}`}>{row.status}</span></td><td className="notes-cell">{row.notes || "—"}</td><td><div className="row-actions"><button className="text-button" onClick={()=>edit(row)}>Edit</button><button className="text-button danger-text" onClick={()=>remove(row._id)}>Delete</button></div></td></tr>)}</tbody></table>{!visible.length&&<div className="empty-state"><strong>No applications yet</strong><p>Add your first application to see it here.</p></div>}</div>
    {open&&<Modal title={editing?"Edit application":"Add an application"} onClose={()=>setOpen(false)}><form className="form-grid" onSubmit={submit}><label className="field full-span"><span>Company *</span><select required value={form.company} onChange={e=>setForm({...form,company:e.target.value})}><option value="">Choose a company</option>{companies.map(c=><option key={c._id} value={c._id}>{c.name}</option>)}</select>{!companies.length&&<small>Add a company first in Company Management.</small>}</label><Field label="Job role *" value={form.role} onChange={e=>setForm({...form,role:e.target.value})} required/><Field label="Applied date" type="date" value={form.appliedDate} onChange={e=>setForm({...form,appliedDate:e.target.value})}/><label className="field"><span>Status</span><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label><label className="field full-span"><span>Notes</span><textarea rows="3" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></label><div className="form-actions full-span"><button type="button" className="button secondary" onClick={()=>setOpen(false)}>Cancel</button><button className="button primary" disabled={!companies.length}>{editing?"Save changes":"Add application"}</button></div></form></Modal>}
  </div>;
}
