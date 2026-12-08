import type { DB, Profile, Session } from "../types";
import { useState } from "react";

interface Props {
  db: DB;
  me: Profile;
  session: Session | null;
  onSave: (n: {
    sessionId: string;
    tutorId: string;
    studentId: string;
    subject: string;
    strengths: string;
    focusAreas: string;
    nextSteps: string;
  }) => void;
  onClose: () => void;
}

export default function Notes({ db, me, session, onSave, onClose }: Props) {
  const [strengths, setStrengths] = useState("");
  const [focusAreas, setFocusAreas] = useState("");
  const [nextSteps, setNextSteps] = useState("");

  // tutor writing a note for a completed session
  if (session && me.role === "tutor") {
    const student = db.profiles.find((p) => p.id === session.studentId);
    const valid = strengths.trim() && focusAreas.trim() && nextSteps.trim();
    return (
      <div className="card narrow">
        <h2>Progress note</h2>
        <p className="muted">
          {session.subject} with {student?.name} · {session.slot}
        </p>
        <label>What went well</label>
        <textarea rows={2} value={strengths} onChange={(e) => setStrengths(e.target.value)} placeholder="e.g. Solved most fraction problems independently" />
        <label>What needs work</label>
        <textarea rows={2} value={focusAreas} onChange={(e) => setFocusAreas(e.target.value)} placeholder="e.g. Still skips steps when cross-multiplying" />
        <label>Plan for next session</label>
        <textarea rows={2} value={nextSteps} onChange={(e) => setNextSteps(e.target.value)} placeholder="e.g. 10 practice problems, then introduce LCM" />
        <div className="row-actions">
          <button
            className="primary"
            disabled={!valid}
            onClick={() => {
              onSave({
                sessionId: session.id,
                tutorId: me.id,
                studentId: session.studentId,
                subject: session.subject,
                strengths,
                focusAreas,
                nextSteps,
              });
              onClose();
            }}
          >
            Save note
          </button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    );
  }

  // timeline view (student sees own notes, tutor sees notes they wrote)
  const mine = db.notes
    .filter((n) => (me.role === "student" ? n.studentId === me.id : n.tutorId === me.id))
    .sort((a, b) => b.createdAt - a.createdAt);
  const name = (id: string) => db.profiles.find((p) => p.id === id)?.name ?? "?";

  return (
    <div>
      <div className="page-head">
        <h2>{me.role === "student" ? "My progress" : "Progress notes"}</h2>
        <p className="page-sub">
          {me.role === "student"
            ? "A timeline of every session note, so improvement is visible."
            : "What you logged after each session."}
        </p>
      </div>
      {mine.length === 0 && (
        <div className="card empty">
          <strong>No notes yet</strong>
          <span>
            {me.role === "student"
              ? "After each session your tutor writes a note. Your progress timeline will appear here."
              : "Complete a session and write the first note."}
          </span>
        </div>
      )}
      <div className="timeline">
        {mine.map((n) => (
          <div className="card note" key={n.id}>
            <div className="note-head">
              <strong>{n.subject}</strong>
              <span className="muted small">
                {me.role === "student" ? `Tutor: ${name(n.tutorId)}` : `Student: ${name(n.studentId)}`} ·{" "}
                {new Date(n.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="note-cols">
              <div>
                <h4>Went well</h4>
                <p>{n.strengths}</p>
              </div>
              <div>
                <h4>Needs work</h4>
                <p>{n.focusAreas}</p>
              </div>
              <div>
                <h4>Next</h4>
                <p>{n.nextSteps}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
