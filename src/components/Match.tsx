import type { DB, Profile } from "../types";
import { matchScore, sharedSlot } from "../store";
import Icon from "./Icon";

function MatchRing({ score }: { score: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score));
  const color = pct >= 80 ? "var(--teal)" : pct >= 50 ? "var(--accent)" : "var(--muted)";
  return (
    <div className="ring-wrap">
      <svg width="58" height="58" viewBox="0 0 58 58">
        <circle cx="29" cy="29" r={r} fill="none" stroke="var(--line)" strokeWidth="5" />
        <circle
          cx="29"
          cy="29"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          transform="rotate(-90 29 29)"
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)" }}
        />
        <text x="29" y="33" textAnchor="middle" fontSize="14" fontWeight="800" fill={color} fontFamily="Inter, sans-serif">
          {pct}
        </text>
      </svg>
      <span className="ring-label">match</span>
    </div>
  );
}

interface Props {
  db: DB;
  me: Profile;
  onRequest: (tutorId: string, subject: string) => void;
  onRespond: (requestId: string, status: "accepted" | "declined") => void;
}

export default function Match({ db, me, onRequest, onRespond }: Props) {
  if (me.role === "student") {
    const tutors = db.profiles
      .filter((p) => p.role === "tutor")
      .map((t) => ({ t, score: matchScore(me, t), slot: sharedSlot(me, t) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    return (
      <div>
        <h2>Your matched tutors</h2>
        <p className="muted">Scored by subject fit, shared language and overlapping free time.</p>
        <div className="card-grid">
          {tutors.map(({ t, score, slot }, i) => {
            const existing = db.requests.find(
              (r) => r.studentId === me.id && r.tutorId === t.id && r.status !== "declined"
            );
            const subject = me.subjects.find((s) => t.subjects.includes(s)) ?? me.subjects[0];
            return (
              <div className="card tutor-card" key={t.id} style={{ animationDelay: `${i * 70}ms` }}>
                <div className="tutor-head">
                  <div className="tutor-id">
                    <span className={"avatar" + (i % 2 ? " warm" : "")}>{t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    <div>
                      <h3>{t.name}</h3>
                      <p className="muted small">{t.subjects.join(" · ")}</p>
                    </div>
                  </div>
                  <MatchRing score={score} />
                </div>
                <p>{t.bio}</p>
                <div className="meta-row">
                  <Icon name="globe" size={16} />
                  <span className="small">Speaks {t.languages.join(", ")}</span>
                </div>
                <div className="meta-row">
                  <Icon name="clock" size={16} />
                  <span className="small">{slot ? `Shared slot: ${slot}` : "No shared slot this week"}</span>
                </div>
                {existing ? (
                  <button className="block" disabled>
                    <Icon name="check" size={16} /> Request {existing.status}
                  </button>
                ) : (
                  <button className="accent block" onClick={() => onRequest(t.id, subject)}>
                    Request {subject} tutoring
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const mine = db.requests
    .filter((r) => r.tutorId === me.id)
    .sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div>
      <h2>Student requests</h2>
      {mine.length === 0 && (
        <div className="card empty">
          <Icon name="users" size={30} />
          <strong>No requests yet</strong>
          <span>New students matching your subjects and free hours will appear here.</span>
        </div>
      )}
      <div className="list">
        {mine.map((r, i) => {
          const student = db.profiles.find((p) => p.id === r.studentId);
          if (!student) return null;
          return (
            <div className="card row" key={r.id} style={{ animationDelay: `${i * 60}ms` }}>
              <div>
                <strong>{student.name}</strong> {student.grade ? `(${student.grade})` : ""} wants help
                with <strong>{r.subject}</strong>
                <p className="muted small">
                  Languages: {student.languages.join(", ")} · Free: {student.slots.join(", ")}
                </p>
              </div>
              {r.status === "pending" ? (
                <div className="row-actions">
                  <button className="primary" onClick={() => onRespond(r.id, "accepted")}>
                    Accept
                  </button>
                  <button onClick={() => onRespond(r.id, "declined")}>Decline</button>
                </div>
              ) : (
                <span className={"badge " + r.status}>{r.status}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
