import { useAuth } from "../context/AuthContext";
export default function Profile(){
 const {user}=useAuth();
 return <div><div className="page-heading"><div><p className="eyebrow">ACCOUNT</p><h1>Profile</h1><p className="muted">Your LaunchPad account information.</p></div></div>
 <section className="panel profile-panel"><div className="profile-avatar">{user?.name?.[0]?.toUpperCase()}</div><div><p className="eyebrow">SIGNED-IN USER</p><h2>{user?.name}</h2><p className="muted">{user?.email}</p></div></section>
 <div className="tip-banner"><div><strong>Account security</strong><p>Your password is stored as a one-way bcrypt hash on the server.</p></div><span className="security-label">Protected account</span></div>
 <p className="muted profile-note">Profile editing and password reset are not included in this first MVP.</p></div>;
}
