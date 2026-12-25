"use client";

import "./dashboard.css";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, Brush, ClipboardList, Headset,
  LayoutDashboard, LogOut, MessageSquare, Package, ShieldCheck, ShoppingBag,
  Ticket, Users, WalletCards
} from "lucide-react";

type SessionData = {
  authenticated: boolean;
  user?: { id: string; username: string; displayName: string; avatar: string };
  permissions?: {
    customerRelations: boolean;
    designers: boolean;
    packaging: boolean;
    supervision: boolean;
    management: boolean;
    executives: boolean;
    staff: boolean;
  };
  error?: string;
};

function FeatureLink({ icon: Icon, title, description, href = "https://discord.gg/zQgeGj2bwg" }: {
  icon: typeof ShoppingBag; title: string; description: string; href?: string;
}) {
  return <a className="dash-feature" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
    <span className="dash-feature-icon"><Icon size={19} strokeWidth={1.7} /></span>
    <span className="dash-feature-copy"><strong>{title}</strong><small>{description}</small></span>
    <ArrowRight size={16} className="dash-feature-arrow" />
  </a>;
}

export default function DashboardPage() {
  const [data, setData] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        setData(result);
      })
      .catch(() => setData({ authenticated: false }))
      .finally(() => setLoading(false));
  }, []);

  const permissions = data?.permissions;
  const roleNames = permissions ? [
    permissions.executives && "Board of Executives",
    permissions.management && "Management",
    permissions.supervision && "Supervision",
    permissions.customerRelations && "Customer Relations",
    permissions.designers && "Design Team",
  ].filter(Boolean) as string[] : [];

  if (loading) return <main className="dashboard-loading"><span className="dash-loader" />Checking your Kairo access…</main>;

  if (!data?.authenticated || !data.user) {
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const loginMessage = params?.get("login");
    return <main className="dashboard-gate">
      <div className="dashboard-gate-card">
        <img src="https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512" alt="Kairo Designs" />
        <span className="dash-kicker">KAIRO DESIGNS / CLIENT PORTAL</span>
        <h1>Your work,<br /><em>in one place.</em></h1>
        <p>Sign in with Discord to access your orders, support tickets and the tools available to your Kairo team role.</p>
        {loginMessage === "not-in-server" && <div className="dash-alert">You need to be a member of the Kairo Discord server to continue.</div>}
        {loginMessage === "not-configured" && <div className="dash-alert">Discord login still needs to be configured by the site administrator.</div>}
        {loginMessage === "failed" && <div className="dash-alert">Discord sign-in couldn't be completed. Please try again.</div>}
        <a className="dash-discord-button" href="/api/auth/discord"><MessageSquare size={17} /> Continue with Discord <ArrowRight size={16} /></a>
        <Link className="dash-back-link" href="/">Back to Kairo Designs</Link>
      </div>
    </main>;
  }

  const { user } = data;
  return <main className="dashboard-page">
    <aside className="dash-sidebar">
      <Link href="/" className="dash-brand"><img src="https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512" alt="" /><span>Kairo <small>DESIGNS</small></span></Link>
      <div className="dash-side-label">WORKSPACE</div>
      <a className="dash-side-link active" href="#overview"><LayoutDashboard size={17} /> Overview</a>
      <a className="dash-side-link" href="#orders"><ShoppingBag size={17} /> My orders</a>
      <a className="dash-side-link" href="#support"><Ticket size={17} /> Support tickets</a>
      <div className="dash-side-label dash-side-label-spaced">YOUR ACCOUNT</div>
      <a className="dash-side-link" href="https://discord.com/channels/1577629240445116496" target="_blank" rel="noreferrer"><MessageSquare size={17} /> Discord server <ArrowRight size={13} /></a>
      <div className="dash-sidebar-bottom">
        <div className="dash-user-mini"><img src={user.avatar} alt="" /><span><strong>{user.displayName}</strong><small>@{user.username}</small></span></div>
        <form action="/api/auth/logout" method="post"><button className="dash-logout" type="submit" aria-label="Sign out"><LogOut size={17} /></button></form>
      </div>
    </aside>

    <section className="dash-main" id="overview">
      <header className="dash-topbar"><div><span>YOUR WORKSPACE</span><strong>Dashboard</strong></div><a href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Kairo Discord <ArrowRight size={14} /></a></header>
      <div className="dash-content">
        <div className="dash-welcome">
          <div><span className="dash-kicker">KAIRO DESIGNS / OVERVIEW</span><h1>Welcome back, {user.displayName}.</h1><p>Your Kairo work and support, all together.</p></div>
          <img src={user.avatar} alt="" />
        </div>

        <div className="dash-role-row"><span><BadgeCheck size={15} /> Signed in with Discord</span>{roleNames.length ? roleNames.map((role) => <span className="dash-role-chip" key={role}>{role}</span>) : <span className="dash-role-chip">Community member</span>}</div>

        <section className="dash-section" id="orders">
          <div className="dash-section-heading"><div><span>YOUR ACCOUNT</span><h2>Member services</h2></div><p>Available to every Kairo member</p></div>
          <div className="dash-feature-grid">
            <FeatureLink icon={ShoppingBag} title="Place an order" description="Request a design, package or web project." />
            <FeatureLink icon={ClipboardList} title="Track your orders" description="See progress and updates on your requests." />
            <FeatureLink icon={Headset} title="Support tickets" description="Get help from the Kairo team." />
            <FeatureLink icon={WalletCards} title="Your requests" description="Keep your work and conversations together." />
          </div>
        </section>

        {permissions?.staff && <section className="dash-section dash-staff-section">
          <div className="dash-section-heading"><div><span>ROLE-BASED ACCESS</span><h2>Staff workspace</h2></div><p>Tools unlocked by your Discord roles</p></div>
          <div className="dash-feature-grid">
            {permissions.customerRelations && <>
              <FeatureLink icon={Headset} title="Customer Relations" description="Customer enquiries, ticket queue and client follow-ups." />
              <FeatureLink icon={Users} title="Client management" description="View and manage customer conversations." />
            </>}
            {permissions.designers && <>
              <FeatureLink icon={Brush} title="Design workspace" description="Your assigned design requests and creative work." />
              {permissions.packaging && <FeatureLink icon={Package} title="Packaging queue" description="Packaging tasks and assigned deliverables." />}
            </>}
            {permissions.supervision && <FeatureLink icon={ShieldCheck} title="Supervision" description="Review work, support staff and oversee requests." />}
            {permissions.management && <>
              <FeatureLink icon={BriefcaseBusiness} title="Management" description="Team operations, workload and service oversight." />
              <FeatureLink icon={ClipboardList} title="Order management" description="Review incoming orders and assign work." />
            </>}
            {permissions.executives && <>
              <FeatureLink icon={ShieldCheck} title="Executive overview" description="Studio-wide activity and operational oversight." />
              <FeatureLink icon={Users} title="Team administration" description="People, roles and internal management." />
            </>}
          </div>
        </section>}

        <section className="dash-section dash-empty-section" id="support">
          <div className="dash-section-heading"><div><span>CONNECTED SERVICES</span><h2>Your activity</h2></div></div>
          <div className="dash-empty-state"><span><Ticket size={20} /></span><div><strong>Your workspace is ready.</strong><p>Your orders and tickets will appear here as the order and ticket systems are connected to Kairo Operations.</p></div></div>
        </section>
        <footer className="dash-footer"><span>© 2026 KAIRO DESIGNS</span><span>Connected to Discord <i /></span></footer>
      </div>
    </section>
  </main>;
}
