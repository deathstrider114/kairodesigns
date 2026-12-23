"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Users, Trophy, Sparkles, Crown } from "lucide-react";

type View = "team" | "creative" | "employee";
type Member = {
  id: string;
  name: string;
  username: string;
  avatar: string;
};
type Group = {
  name: string;
  members: Member[];
};

export default function TeamDirectory({ view }: { view: View }) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/team?view=${view}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Couldn't load team members.");
        if (!cancelled) setGroups(data.groups || []);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Couldn't load team members.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [view]);

  if (loading) {
    return <div className="directory-state"><RefreshCw size={17} className="directory-spinner" /> Loading members from Discord…</div>;
  }

  if (error) {
    return <div className="directory-state directory-error">{error}</div>;
  }

  const total = groups.reduce((count, group) => count + group.members.length, 0);

  if (view === "employee") {
    const winners = groups.flatMap((group) => group.members);

    if (!winners.length) {
      return (
        <section className="eom-empty">
          <div className="eom-empty-icon"><Trophy size={27} /></div>
          <h2>The spotlight is waiting.</h2>
          <p>Our next Employee of the Month will be celebrated here. Check back soon.</p>
        </section>
      );
    }

    return (
      <section className="eom-winners" aria-label="Employee of the Month recipients">
        <div className="eom-section-heading">
          <div><Sparkles size={17} /><span>THE SPOTLIGHT</span></div>
          <span>{winners.length} {winners.length === 1 ? "honouree" : "honourees"}</span>
        </div>
        <div className="eom-winner-grid">
          {winners.map((member, index) => (
            <article className="eom-winner-card" key={member.id}>
              <div className="eom-card-glow" />
              <div className="eom-laurel" aria-hidden="true"><Crown size={25} /></div>
              <div className="eom-avatar-wrap">
                <img src={member.avatar} alt="" loading="lazy" />
                <span><Trophy size={15} /></span>
              </div>
              <div className="eom-award-label">EMPLOYEE OF THE MONTH</div>
              <h2>{member.name}</h2>
              <p>@{member.username}</p>
              <div className="eom-congratulations"><Sparkles size={14} /> Congratulations{winners.length > 1 ? "" : "!"}</div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (!total) {
    return <div className="directory-state"><Users size={18} /> No members have been assigned to this role yet.</div>;
  }

  return (
    <div className="team-directory">
      {groups.map((group) => (
        <section className="directory-group" key={group.name}>
          <div className="directory-heading">
            <h2>{group.name}</h2>
            <span>{group.members.length} {group.members.length === 1 ? "member" : "members"}</span>
          </div>
          {group.members.length ? (
            <div className="member-grid">
              {group.members.map((member) => (
                <article className="member-card" key={member.id}>
                  <img src={member.avatar} alt="" loading="lazy" />
                  <div className="member-details">
                    <strong>{member.name}</strong>
                    <span>@{member.username}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="directory-empty">No members in this team yet.</p>
          )}
        </section>
      ))}
    </div>
  );
}
