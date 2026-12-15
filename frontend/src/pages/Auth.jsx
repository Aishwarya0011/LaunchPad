import React from "react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;
  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); }

  async function submit(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      navigate("/");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <div className="auth-screen">
    <div className="auth-art">
      <div className="brand brand-light"><span className="brand-mark">L</span><span>LaunchPad</span></div>
      <div className="auth-message"><p className="eyebrow">YOUR CAREER, IN MOTION</p><h1>Make every opportunity<br/>count.</h1><p>One calm workspace to organize your placement journey, track applications and prepare for what's next.</p></div>
      <div className="auth-foot">A clearer path from campus to career.</div>
    </div>
    <div className="auth-panel"><form className="auth-form" onSubmit={submit}>
      <p className="eyebrow">{isRegister ? "GET STARTED" : "WELCOME BACK"}</p>
      <h2>{isRegister ? "Create your account" : "Sign in to LaunchPad"}</h2>
      <p className="muted">{isRegister ? "Start organizing your placement journey." : "Pick up where you left off."}</p>
      {isRegister && <label className="field"><span>Full name</span><input name="name" value={form.name} onChange={change} required placeholder="Your name"/></label>}
      <label className="field"><span>Email address</span><input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
      <label className="field"><span>Password</span><input name="password" type="password" minLength="8" value={form.password} onChange={change} required placeholder="At least 8 characters"/></label>
      {error && <div className="alert error">{error}</div>}
      <button className="button primary full" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account" : "Sign in"}</button>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to LaunchPad?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
    </form></div>
  </div>;
}
