"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Users, Trophy } from "lucide-react";

type View = "team" | "creative" | "employee";
type MemberRole = { id: string; name: string };
type Member = { id: string; name: string; username: string; avatar: string; roles: MemberRole[] };
type Group = { name: string; members: Member[] };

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
          <span className="eom-certificate-overline">KAIRO DESIGNS · RECOGNITION</span>
          <h2>Recipient to be announced</h2>
          <p>The next Employee of the Month will be recognised here.</p>
        </section>
      );
    }

    return (
      <section className="eom-winners" aria-label="Employee of the Month recipients">
        {winners.map((member) => (
          <article className="eom-winner-card" key={member.id} onCopy={(event) => event.preventDefault()} onContextMenu={(event) => event.preventDefault()} onDragStart={(event) => event.preventDefault()}>
            <div className="eom-certificate-topline">
              <span>KAIRO DESIGNS</span>
              <span>OFFICIAL RECOGNITION</span>
            </div>
            <div className="eom-certificate-rule" />
            <div className="eom-certificate-body">
              <div className="eom-award-mark"><Trophy size={22} /></div>
              <span className="eom-winner-copy-label">CERTIFICATE OF APPRECIATION</span>
              <h2>Employee of the Month</h2>
              <p className="eom-certificate-presented">Presented to</p>
              <div className="eom-certificate-recipient">
                <img src={member.avatar} alt="" loading="lazy" />
                <div className="eom-winner-copy">
                  <strong>{member.name}</strong>
                  <span>@{member.username}</span>
                </div>
              </div>
              <p className="eom-certificate-message">In recognition of your dedication, effort, and contribution to Kairo Designs.</p>
            </div>
            <div className="eom-certificate-bottom">
              <span>WITH APPRECIATION</span>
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
                <details className="member-card" key={member.id}>
                  <summary>
                    <img src={member.avatar} alt="" loading="lazy" />
                    <span className="member-details">
                      <strong>{member.name}</strong>
                      <span>@{member.username}</span>
                    </span>
                    <span className="member-expand" aria-hidden="true">+</span>
                  </summary>
                  <div className="member-expanded">
                    <div className="member-expanded-inner">
                    <div className="member-role-list">
                      <span className="member-role-heading">Assigned Discord roles</span>
                      {member.roles.length ? (
                        <div className="member-role-tags">
                          {member.roles.map((role) => <span className="member-role-tag" key={role.id}>{role.name}</span>)}
                        </div>
                      ) : (
                        <span className="member-no-roles">No additional roles assigned.</span>
                      )}
                    </div>
                    <a href={`https://discord.com/users/${member.id}`} target="_blank" rel="noreferrer">Discord profile <span aria-hidden="true">↗</span></a>
                    </div>
                  </div>
                </details>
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
