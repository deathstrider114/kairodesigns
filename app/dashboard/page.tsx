"use client";

import "./dashboard.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, Brush, ClipboardList, Headset, LayoutDashboard, LogOut, MessageSquare, Package, Plus, ShieldCheck, ShoppingBag, Ticket, Users } from "lucide-react";

type User = {id:string;username:string;displayName:string;avatar:string};
type Permissions = {customerRelations:boolean;designers:boolean;packaging:boolean;supervision:boolean;management:boolean;executives:boolean;staff:boolean};
type Item = {id:string;number:number;title?:string;subject?:string;service?:string;status:string;updatedAt:string};
type Dashboard = {orders:Item[];tickets:Item[];summary:{orders:number;activeOrders:number;tickets:number;openTickets:number}};
type Session = {authenticated:boolean;user?:User;permissions?:Permissions;error?:string};
const labels:Record<string,string>={pending:"Awaiting review",reviewing:"Being reviewed",in_progress:"In progress",revision:"Revision requested",completed:"Completed",cancelled:"Cancelled",open:"Open",waiting:"Awaiting reply",resolved:"Resolved",closed:"Closed"};

export default function DashboardPage(){
 const [session,setSession]=useState<Session|null>(null);
 const [dashboard,setDashboard]=useState<Dashboard|null>(null);
 const [loading,setLoading]=useState(true);
 const [modal,setModal]=useState<"order"|"ticket"|null>(null);
 const [saving,setSaving]=useState(false);
 const [error,setError]=useState("");
 const [form,setForm]=useState({title:"",service:"Discord",description:"",referenceUrl:"",category:"general"});
 async function loadData(){
  const response=await fetch("/api/dashboard",{cache:"no-store"});
  const json=await response.json();
  if(!response.ok) throw new Error(json.error||"Couldn't load your workspace.");
  setDashboard(json);
 }
 useEffect(()=>{(async()=>{try{const response=await fetch("/api/auth/session",{cache:"no-store"});const result=await response.json();setSession(result);if(result.authenticated) await loadData();}catch(e){setError(e instanceof Error?e.message:"Couldn't load dashboard.");}finally{setLoading(false);}})();},[]);
 async function submit(e:React.FormEvent){
  e.preventDefault();if(!modal)return;setSaving(true);setError("");
  try{
   const response=await fetch("/api/dashboard/"+(modal==="order"?"orders":"tickets"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   const result=await response.json();if(!response.ok)throw new Error(result.error||"Couldn't submit.");
   setModal(null);setForm({title:"",service:"Discord",description:"",referenceUrl:"",category:"general"});await loadData();
  }catch(e){setError(e instanceof Error?e.message:"Couldn't submit.");}finally{setSaving(false);}
 }
 const p=session?.permissions;
 const roleNames=p?[
  p.executives&&"Board of Executives",p.management&&"Management",p.supervision&&"Supervision",
  p.customerRelations&&"Customer Relations",p.designers&&"Design Team",p.packaging&&"Packaging"
 ].filter(Boolean) as string[]:[];
 if(loading)return <main className="dashboard-loading"><span className="dash-loader"/>Loading your Kairo workspace…</main>;
 if(!session?.authenticated||!session.user)return <main className="dashboard-gate"><div className="dashboard-gate-card">
  <img src="https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512" alt="Kairo Designs"/>
  <span className="dash-kicker">KAIRO DESIGNS / CLIENT PORTAL</span><h1>Your work,<br/><em>in one place.</em></h1>
  <p>Sign in with Discord to access your orders, support tickets and the tools available to your Kairo team role.</p>
  {typeof window!=="undefined"&&new URLSearchParams(window.location.search).get("login")==="not-in-server"&&<div className="dash-alert">You need to be a member of the Kairo Discord server to continue.</div>}
  {typeof window!=="undefined"&&new URLSearchParams(window.location.search).get("login")==="not-configured"&&<div className="dash-alert">Discord login still needs to be configured by the site administrator.</div>}
  <a className="dash-discord-button" href="/api/auth/discord"><MessageSquare size={17}/> Continue with Discord <ArrowRight size={16}/></a><Link className="dash-back-link" href="/">Back to Kairo Designs</Link>
 </div></main>;
 const {user}=session;
 return <main className="dashboard-page">
  <aside className="dash-sidebar"><Link href="/" className="dash-brand"><img src="https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512" alt=""/><span>Kairo <small>DESIGNS</small></span></Link>
   <div className="dash-side-label">WORKSPACE</div><a className="dash-side-link active" href="#overview"><LayoutDashboard size={17}/> Overview</a><a className="dash-side-link" href="#orders"><ShoppingBag size={17}/> My orders</a><a className="dash-side-link" href="#support"><Ticket size={17}/> Support tickets</a>
   {p?.staff&&<><div className="dash-side-label dash-side-label-spaced">TEAM TOOLS</div>{(p.customerRelations||p.management||p.executives)&&<a className="dash-side-link" href="#staff"><Headset size={17}/> Customer relations</a>}{(p.designers||p.management||p.executives)&&<a className="dash-side-link" href="#staff"><Brush size={17}/> Design queue</a>}{(p.supervision||p.management||p.executives)&&<a className="dash-side-link" href="#staff"><ShieldCheck size={17}/> Staff oversight</a>}</>}
   <div className="dash-sidebar-bottom"><div className="dash-user-mini"><img src={user.avatar} alt=""/><span><strong>{user.displayName}</strong><small>@{user.username}</small></span></div><form action="/api/auth/logout" method="post"><button className="dash-logout" type="submit" aria-label="Sign out"><LogOut size={17}/></button></form></div>
  </aside>
  <section className="dash-main" id="overview"><header className="dash-topbar"><div><span>YOUR WORKSPACE</span><strong>Dashboard</strong></div><a href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Kairo Discord <ArrowRight size={14}/></a></header>
   <div className="dash-content"><div className="dash-welcome"><div><span className="dash-kicker">KAIRO DESIGNS / OVERVIEW</span><h1>Welcome back, {user.displayName}.</h1><p>Your Kairo work and support, all together.</p></div><img src={user.avatar} alt=""/></div>
    <div className="dash-role-row"><span><BadgeCheck size={15}/> Signed in with Discord</span>{roleNames.length?roleNames.map(role=><span className="dash-role-chip" key={role}>{role}</span>):<span className="dash-role-chip">Community member</span>}</div>
    {error&&<div className="dash-alert">{error}</div>}
    <section className="dash-section"><div className="dash-section-heading"><div><span>YOUR ACCOUNT</span><h2>Workspace overview</h2></div><p>Available to every Kairo member</p></div>
     <div className="dash-stats"><article><span>All orders</span><strong>{dashboard?.summary.orders??0}</strong><small>Requests you've placed</small></article><article><span>Active orders</span><strong>{dashboard?.summary.activeOrders??0}</strong><small>Currently being worked on</small></article><article><span>Support tickets</span><strong>{dashboard?.summary.tickets??0}</strong><small>{dashboard?.summary.openTickets??0} awaiting a reply</small></article></div>
     <div className="dash-action-row"><button onClick={()=>setModal("order")}><Plus size={16}/> Place an order</button><button onClick={()=>setModal("ticket")}><Ticket size={16}/> Open a support ticket</button></div>
    </section>
    <section className="dash-section" id="orders"><div className="dash-section-heading"><div><span>YOUR REQUESTS</span><h2>Recent orders</h2></div><button className="dash-text-button" onClick={()=>setModal("order")}>New order <Plus size={14}/></button></div>
     {dashboard?.orders.length?<div className="dash-record-list">{dashboard.orders.map(item=><article key={item.id}><span className="dash-record-icon"><Package size={17}/></span><div><strong>#{item.number} · {item.title}</strong><small>{item.service}</small></div><span className={"dash-record-status "+item.status}>{labels[item.status]||item.status}</span></article>)}</div>:<div className="dash-empty-state"><span><ShoppingBag size={20}/></span><div><strong>No orders yet.</strong><p>Your submitted orders and their progress will show up here.</p></div><button onClick={()=>setModal("order")}>Place your first order <ArrowRight size={14}/></button></div>}
    </section>
    <section className="dash-section" id="support"><div className="dash-section-heading"><div><span>CONVERSATIONS</span><h2>Support tickets</h2></div><button className="dash-text-button" onClick={()=>setModal("ticket")}>New ticket <Plus size={14}/></button></div>
     {dashboard?.tickets.length?<div className="dash-record-list">{dashboard.tickets.map(item=><article key={item.id}><span className="dash-record-icon"><Ticket size={17}/></span><div><strong>#{item.number} · {item.subject}</strong><small>{new Date(item.updatedAt).toLocaleDateString()}</small></div><span className={"dash-record-status "+item.status}>{labels[item.status]||item.status}</span></article>)}</div>:<div className="dash-empty-state"><span><Headset size={20}/></span><div><strong>No support tickets.</strong><p>Start a private conversation with the Kairo team whenever you need help.</p></div><button onClick={()=>setModal("ticket")}>Create a ticket <ArrowRight size={14}/></button></div>}
    </section>
    {p?.staff&&<section className="dash-section dash-staff-section" id="staff"><div className="dash-section-heading"><div><span>ROLE-BASED ACCESS</span><h2>Your team workspace</h2></div><p>Based on your current Discord server roles</p></div><div className="dash-feature-grid">
     {(p.customerRelations||p.management||p.executives)&&<article className="dash-feature"><span className="dash-feature-icon"><Headset/></span><span className="dash-feature-copy"><strong>Customer Relations</strong><small>Customer enquiries, ticket queue and client follow-ups.</small></span></article>}
     {p.designers&&<article className="dash-feature"><span className="dash-feature-icon"><Brush/></span><span className="dash-feature-copy"><strong>Design workspace</strong><small>Assigned design requests and creative work.</small></span></article>}
     {p.packaging&&<article className="dash-feature"><span className="dash-feature-icon"><Package/></span><span className="dash-feature-copy"><strong>Packaging queue</strong><small>Packaging requests and assigned deliverables.</small></span></article>}
     {(p.supervision||p.management||p.executives)&&<article className="dash-feature"><span className="dash-feature-icon"><Users/></span><span className="dash-feature-copy"><strong>Staff oversight</strong><small>Review team activity and support operations.</small></span></article>}
    </div></section>}
    <footer className="dash-footer"><span>© 2026 KAIRO DESIGNS</span><span>Discord role verification enabled</span></footer>
   </div>
  </section>
  {modal&&<div className="dash-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(null);}}><form className="dash-modal" onSubmit={submit}><button type="button" className="dash-modal-close" onClick={()=>setModal(null)}>×</button><span className="dash-kicker">{modal==="order"?"NEW ORDER":"SUPPORT"}</span><h2>{modal==="order"?"Place an order.":"Open a ticket."}</h2><p>{modal==="order"?"Tell us what you need and the team will review your request.":"Send a message to the Kairo team. You can follow the conversation here."}</p>
   <label>{modal==="order"?"What do you need?":"Subject"}<input required maxLength={120} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder={modal==="order"?"e.g. Discord server design":"What can we help with?"}/></label>
   {modal==="order"?<><label>Service<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option>Discord</option><option>Roblox</option><option>Web</option><option>Other</option></select></label><label>Reference link (optional)<input type="url" value={form.referenceUrl} onChange={e=>setForm({...form,referenceUrl:e.target.value})} placeholder="https://"/></label></>:<label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option value="general">General question</option><option value="order">Existing order</option><option value="billing">Payment</option><option value="other">Other</option></select></label>}
   <label>{modal==="order"?"Project details":"Message"}<textarea required rows={5} maxLength={5000} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Write a few details…"/></label><button className="dash-discord-button" disabled={saving}>{saving?"Submitting…":modal==="order"?"Submit order":"Create ticket"} <ArrowRight size={15}/></button>
  </form></div>}
 </main>;
}
