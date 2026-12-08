import type { DB, Profile } from "../types";
import { SLOTS, SUBJECTS } from "../types";
import { useState } from "react";

interface Props {
  db: DB;
  me: Profile;
  onSchedule: (s: { tutorId: string; studentId: string; subject: string; slot: string }) => void;
  onComplete: (sessionId: string) => void;
  onCancel: (sessionId: string) => void;
  onNote: (sessionId: string) => void;
}

export default function Sessions({ db, me, onSchedule, onComplete, onCancel, onNote }: Props) {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [partnerId, setPartnerId] = useState("");

  const mine = db.sessions
    .filter((s) => s.tutorId === me.id || s.studentId === me.id)
    .sort((a, b) => (a.status === "scheduled" ? -1 : 1) - (b.status === "scheduled" ? -1 : 1));

  // accepted partners for scheduling
  const accepted = db.requests.filter(
    (r) => r.status === "accepted" && (r.studentId === me.id || r.tutorId === me.id)
  );
  const partners = accepted
    .map((r) => db.profiles.find((p) => p.id === (me.role === "tutor" ? r.studentId : r.tutorId)))
    .filter((p): p is Profile => !!p);

  const name = (id: string) => db.profiles.find((p) => p.id === id)?.name ?? "?";

  return (
    <div>
      <div className="page-head">
        <h2>Sessions</h2>
        <p className="page-sub">Schedule over Google Meet, then log how it went.</p>
      </div>

      {partners.length > 0 && (
        <div className="card">
          <h3>Schedule a session</h3>
          <div className="form-row">
            <select value={partnerId || partners[0]?.id} onChange={(e) => setPartnerId(e.target.value)}>
              {partners.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              {SUBJECTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select value={slot} onChange={(e) => setSlot(e.target.value)}>
              {SLOTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button
              className="primary"
              onClick={() => {
                const partner = partnerId || partners[0].id;
                onSchedule(
                  me.role === "tutor"
                    ? { tutorId: me.id, studentId: partner, subject, slot }
                    : { tutorId: partner, studentId: me.id, subject, slot }
                );
              }}
            >
              Schedule
            </button>
          </div>
          <p className="muted small">A Google Meet link is generated automatically.</p>
        </div>
      )}

      <div className="list">
        {mine.length === 0 && (
          <div className="card empty">
            <strong>No sessions yet</strong>
            <span>Once a match is accepted, scheduled sessions will show up here.</span>
          </div>
        )}
        {mine.map((s) => {
          const other = me.role === "tutor" ? s.studentId : s.tutorId;
          const hasNote = db.notes.some((n) => n.sessionId === s.id);
          return (
            <div className="card row" key={s.id}>
              <div>
                <strong>{s.subject}</strong> with {name(other)}
                <p className="muted small">
                  {s.slot} · <a href={s.meetLink}>Meet link</a> ·{" "}
                  <span className={"badge " + s.status}>{s.status}</span>
                  {s.status === "completed" && (hasNote ? " · note written" : " · note missing")}
                </p>
              </div>
              <div className="row-actions">
                {s.status === "scheduled" && me.role === "tutor" && (
                  <>
                    <button className="primary" onClick={() => onComplete(s.id)}>
                      Mark completed
                    </button>
                    <button onClick={() => onCancel(s.id)}>Cancel</button>
                  </>
                )}
                {s.status === "completed" && me.role === "tutor" && !hasNote && (
                  <button className="primary" onClick={() => onNote(s.id)}>
                    Write progress note
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
