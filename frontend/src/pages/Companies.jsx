import { useEffect, useState } from "react";
import { api } from "../api";
import Modal from "../components/Modal";
import Field from "../components/Field";

const blank = { name: "", website: "", location: "", industry: "", description: "" };

export default function Companies() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  async function load() { try { setRows(await api("/companies")); } catch (e) { setError(e.message); } }
  useEffect(() => { load(); }, []);
  function startEdit(row) { setEditing(row._id); setForm({ name: row.name, website: row.website || "", location: row.location || "", industry: row.industry || "", description: row.description || "" }); setOpen(true); }
  function startAdd() { setEditing(null); setForm(blank); setOpen(true); }
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      await api(editing ? `/companies/${editing}` : "/companies", { method: editing ? "PUT" : "POST", body: JSON.stringify(form) });
      setOpen(false); setForm(blank); setEditing(null); await load();
    } catch (err) { setError(err.message); }
  }
  async function remove(id) {
    if (!window.confirm("Delete this company? Applications linked to it may no longer display correctly.")) return;
    try { await api(`/companies/${id}`, { method: "DELETE" }); await load(); } catch (e) { setError(e.message); }
  }
  const visible = rows.filter(row => `${row.name} ${row.industry} ${row.location}`.toLowerCase().includes(query.toLowerCase()));

  return <div>
    <div className="page-heading"><div><p className="eyebrow">YOUR EMPLOYER LIST</p><h1>Companies</h1><p className="muted">Keep useful company information in one place.</p></div><button className="button primary" onClick={startAdd}>+ Add company</button></div>
    {error && <div className="alert error">{error}</div>}
    <div className="toolbar"><input className="search-input" placeholder="Search companies…" value={query} onChange={e => setQuery(e.target.value)}/><span className="muted">{visible.length} companies</span></div>
    <div className="card-grid">{visible.map(row => <article className="company-card" key={row._id}><div className="company-top"><div className="company-logo">{row.name[0]?.toUpperCase()}</div><span className="pill">{row.industry || "Company"}</span></div><h3>{row.name}</h3><p className="muted">{row.location || "Location not added"}</p>{row.description && <p className="card-description">{row.description}</p>}{row.website && <a className="text-link" href={row.website.startsWith("http") ? row.website : `https://${row.website}`} target="_blank" rel="noreferrer">Visit website ↗</a>}<div className="card-actions"><button className="text-button" onClick={() => startEdit(row)}>Edit</button><button className="text-button danger-text" onClick={() => remove(row._id)}>Delete</button></div></article>)}</div>
    {!visible.length && <div className="empty-state large"><span className="empty-icon">▤</span><strong>No companies found</strong><p>Add a company to start building your list.</p><button className="button secondary" onClick={startAdd}>Add your first company</button></div>}
    {open && <Modal title={editing ? "Edit company" : "Add a company"} onClose={() => setOpen(false)}><form onSubmit={submit} className="form-grid"><Field label="Company name *" value={form.name} onChange={e => setForm({...form,name:e.target.value})} required/><Field label="Website" value={form.website} onChange={e => setForm({...form,website:e.target.value})} placeholder="company.com"/><Field label="Location" value={form.location} onChange={e => setForm({...form,location:e.target.value})}/><Field label="Industry" value={form.industry} onChange={e => setForm({...form,industry:e.target.value})}/><label className="field full-span"><span>Description</span><textarea rows="3" value={form.description} onChange={e => setForm({...form,description:e.target.value})}/></label><div className="form-actions full-span"><button type="button" className="button secondary" onClick={() => setOpen(false)}>Cancel</button><button className="button primary">{editing ? "Save changes" : "Add company"}</button></div></form></Modal>}
  </div>;
}
