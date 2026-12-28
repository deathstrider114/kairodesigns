"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, RefreshCw, Users, Trophy, X } from "lucide-react";

type View = "team" | "creative" | "employee";
type MemberRole = { id: string; name: string };
type Member = { id: string; name: string; username: string; avatar: string; roles: MemberRole[] };
type Group = { name: string; members: Member[] };

export default function TeamDirectory({ view }: { view: View }) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/team?view=${view}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Couldn't load team members.");
        }

        if (!cancelled) setGroups(data.groups || []);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Couldn't load team members.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [view]);

  useEffect(() => {
    if (!selectedMember) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedMember]);

  if (loading) {
    return (
      <div className="directory-state">
        <RefreshCw size={16} className="directory-spinner" />
        Loading members…
      </div>
    );
  }

  if (error) {
    return <div className="directory-state directory-error">{error}</div>;
  }

  const total = groups.reduce((count, group) => count + group.members.length, 0);

  if (view === "employee") {
    const winners = groups.flatMap((group) => group.members);

    if (!winners.length) {
      return (
        <section className="eom-empty" aria-label="Employee of the Month certificate">
          <div className="eom-certificate-seal"><Trophy size={22} /></div>
          <span className="eom-certificate-overline">STAFF SPOTLIGHT</span>
          <h2>No one featured yet</h2>
          <p>Check back soon to see who we're recognising.</p>
        </section>
      );
    }

    return (
      <section className="eom-winners" aria-label="Employee of the Month recipients">
        {winners.map((member) => (
          <article className="eom-winner-card" key={member.id} onCopy={(event) => event.preventDefault()} onContextMenu={(event) => event.preventDefault()} onDragStart={(event) => event.preventDefault()}>
            <div className="eom-certificate-topline">
              <span>KAIRO DESIGNS</span>
              <span>TEAM SPOTLIGHT</span>
            </div>
            <div className="eom-certificate-rule" />
            <div className="eom-certificate-body">
              <div className="eom-award-mark"><Trophy size={22} /></div>
              <span className="eom-winner-copy-label">A THANK-YOU FROM THE TEAM</span>
              <h2>Employee of the Month</h2>
              <p className="eom-certificate-presented">Presented to</p>
              <div className="eom-certificate-recipient">
                <img src={member.avatar} alt="" loading="lazy" />
                <div className="eom-winner-copy">
                  <strong>{member.name}</strong>
                  <span>@{member.username}</span>
                </div>
              </div>
              <p className="eom-certificate-message">Thanks for the time and effort you've put into the team.</p>
            </div>
            <div className="eom-certificate-bottom">
              <span>THANK YOU</span>
              <span className="eom-certificate-stamp"><Trophy size={16} /></span>
              <span>KAIRO DESIGNS</span>
            </div>
          </article>
        ))}
      </section>
    );
  }

  if (!total) {
    return (
      <div className="directory-state">
        <Users size={17} />
        No members have been assigned to this role yet.
      </div>
    );
  }

  return (
    <>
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
                  <button className="member-select-card" key={member.id} type="button" onClick={() => setSelectedMember(member)} aria-label={`View ${member.name}'s profile`}>
                    <img src={member.avatar} alt="" loading="lazy" />
                    <span className="member-select-details">
                      <strong>{member.name}</strong>
                      <span>@{member.username}</span>
                    </span>
                    <ArrowUpRight className="member-select-arrow" size={18} aria-hidden="true" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="directory-empty">No members in this team yet.</p>
            )}
          </section>
        ))}
      </div>

      {selectedMember && (
        <div className="member-profile-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedMember(null);
        }}>
          <section className="member-profile-dialog" role="dialog" aria-modal="true" aria-labelledby="member-profile-name">
            <button className="member-profile-close" type="button" onClick={() => setSelectedMember(null)} aria-label="Close profile">
              <X size={19} />
            </button>
            <div className="member-profile-heading">
              <img src={selectedMember.avatar} alt="" />
              <div>
                <h2 id="member-profile-name">{selectedMember.name}</h2>
                <p>@{selectedMember.username}</p>
              </div>
            </div>
            <div className="member-profile-divider" />
            <div className="member-profile-roles">
              <h3>Roles</h3>
              {selectedMember.roles.length ? (
                <ul>
                  {selectedMember.roles.map((role) => <li key={role.id}>{role.name}</li>)}
                </ul>
              ) : (
                <p>No additional roles to display.</p>
              )}
            </div>
            <a className="member-profile-link" href={`https://discord.com/users/${selectedMember.id}`} target="_blank" rel="noreferrer">
              View Discord profile <ArrowUpRight size={17} />
            </a>
          </section>
        </div>
      )}
    </>
  );
}
