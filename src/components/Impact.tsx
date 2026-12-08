import type { DB } from "../types";
import Icon from "./Icon";

export default function Impact({ db }: { db: DB }) {
  const tutors = db.profiles.filter((p) => p.role === "tutor");
  const students = db.profiles.filter((p) => p.role === "student");
  const completed = db.sessions.filter((s) => s.status === "completed");
  const scheduled = db.sessions.filter((s) => s.status === "scheduled");
  const subjects = new Set(db.sessions.map((s) => s.subject));
  const languages = new Set(db.profiles.flatMap((p) => p.languages));
  const notesPerSession = completed.length ? db.notes.length / completed.length : 0;

  return (
    <div>
      <div className="page-head">
        <h2>Community impact</h2>
        <p className="page-sub">
          Every number here comes from real activity on the platform. This is how we prove
          volunteering turns into learning.
        </p>
      </div>
      <div className="stat-grid wide">
        <div className="card stat">
          <span className="stat-num">{tutors.length}</span>
          <span className="stat-icon teal"><Icon name="users" size={18} /></span>
          <span className="stat-label">volunteer tutors</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{students.length}</span>
          <span className="stat-icon"><Icon name="book" size={18} /></span>
          <span className="stat-label">students matched</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{completed.length}</span>
          <span className="stat-icon teal"><Icon name="check" size={18} /></span>
          <span className="stat-label">sessions completed</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{scheduled.length}</span>
          <span className="stat-icon"><Icon name="calendar" size={18} /></span>
          <span className="stat-label">sessions upcoming</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{subjects.size}</span>
          <span className="stat-icon teal"><Icon name="book" size={18} /></span>
          <span className="stat-label">subjects taught</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{languages.size}</span>
          <span className="stat-icon"><Icon name="globe" size={18} /></span>
          <span className="stat-label">languages</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{db.notes.length}</span>
          <span className="stat-icon teal"><Icon name="note" size={18} /></span>
          <span className="stat-label">progress notes written</span>
        </div>
        <div className="card stat">
          <span className="stat-num">{Math.round(notesPerSession * 100)}%</span>
          <span className="stat-icon"><Icon name="chart" size={18} /></span>
          <span className="stat-label">sessions with notes</span>
        </div>
      </div>

      <div className="card">
        <h3>Recent activity</h3>
        <ul className="activity">
          {db.notes
            .slice()
            .sort((a, b) => b.createdAt - a.createdAt)
            .slice(0, 5)
            .map((n) => (
              <li key={n.id}>
                A tutor logged a <strong>{n.subject}</strong> progress note - next step:{" "}
                {n.nextSteps.split(".")[0]}.
              </li>
            ))}
          {db.sessions
            .filter((s) => s.status === "scheduled")
            .map((s) => (
              <li key={s.id}>
                Upcoming: <strong>{s.subject}</strong> session, {s.slot}.
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
