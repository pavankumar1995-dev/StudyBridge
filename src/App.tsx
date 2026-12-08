import { useState } from "react";
import type { DB, Profile, Session } from "./types";
import {
  loadDB,
  saveDB,
  addProfile,
  addRequest,
  setRequestStatus,
  addSession,
  setSessionStatus,
  addNote,
} from "./store";
import Landing from "./components/Landing";
import Onboarding from "./components/Onboarding";
import Match from "./components/Match";
import Sessions from "./components/Sessions";
import Notes from "./components/Notes";
import Impact from "./components/Impact";
import Icon from "./components/Icon";

type Tab = "dashboard" | "match" | "sessions" | "progress" | "impact";

export default function App() {
  const [db, setDB] = useState<DB>(loadDB);
  const [meId, setMeId] = useState<string | null>(null);
  const [entered, setEntered] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [noteSession, setNoteSession] = useState<Session | null>(null);

  const update = (next: DB) => {
    setDB(next);
    saveDB(next);
  };

  const me = db.profiles.find((p) => p.id === meId) ?? null;

  if (!entered && !me) {
    return (
      <div className="shell">
        <Header me={null} onSignOut={() => {}} />
        <main>
          <Landing onStart={() => setEntered(true)} />
        </main>
        <Footer />
      </div>
    );
  }

  if (!me) {
    return (
      <div className="shell">
        <Header me={null} onSignOut={() => {}} />
        <main>
          <Onboarding
            existing={db.profiles}
            onSignIn={(id) => setMeId(id)}
            onCreate={(p) => {
              const next = addProfile(db, p);
              update(next);
              setMeId(next.profiles[next.profiles.length - 1].id);
            }}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const mySessions = db.sessions.filter((s) => s.tutorId === me.id || s.studentId === me.id);
  const upcoming = mySessions.filter((s) => s.status === "scheduled");
  const myNotes = db.notes.filter((n) => (me.role === "student" ? n.studentId === me.id : n.tutorId === me.id));
  const pendingForMe =
    me.role === "tutor"
      ? db.requests.filter((r) => r.tutorId === me.id && r.status === "pending").length
      : db.requests.filter((r) => r.studentId === me.id && r.status === "pending").length;

  const tabs: { id: Tab; label: string; icon: Parameters<typeof Icon>[0]["name"] }[] = [
    { id: "dashboard", label: "Dashboard", icon: "home" },
    { id: "match", label: me.role === "student" ? "Find tutors" : "Requests", icon: "users" },
    { id: "sessions", label: "Sessions", icon: "calendar" },
    { id: "progress", label: me.role === "student" ? "My progress" : "Notes", icon: "note" },
    { id: "impact", label: "Impact", icon: "chart" },
  ];

  return (
    <div className="shell">
      <Header me={me} onSignOut={() => { setMeId(null); setNoteSession(null); }} />
      <div className="app-body">
        <nav className="side">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? "on" : ""}
              onClick={() => { setTab(t.id); setNoteSession(null); }}
            >
              <Icon name={t.icon} size={18} /> {t.label}
            </button>
          ))}
        </nav>
        <main className="app-main">
          {noteSession ? (
            <Notes db={db} me={me} session={noteSession} onSave={(n) => update(addNote(db, n))} onClose={() => setNoteSession(null)} />
          ) : tab === "dashboard" ? (
            <div>
              <h2>Namaste, {me.name.split(" ")[0]}</h2>
              <div className="stat-grid wide">
                <div className="card stat">
                  <span className="stat-num">{upcoming.length}</span>
                  <span className="stat-label">upcoming sessions</span>
                </div>
                <div className="card stat">
                  <span className="stat-num">{pendingForMe}</span>
                  <span className="stat-label">{me.role === "tutor" ? "requests waiting" : "pending requests"}</span>
                </div>
                <div className="card stat">
                  <span className="stat-num">{myNotes.length}</span>
                  <span className="stat-label">progress notes</span>
                </div>
              </div>
              {upcoming.length > 0 && (
                <div className="card">
                  <h3>Next session</h3>
                  {upcoming.slice(0, 1).map((s) => (
                    <p key={s.id} className="meta-row">
                      <Icon name="video" size={18} />
                      <span>
                        <strong>{s.subject}</strong>, {s.slot} · <a href={s.meetLink}>Join on Meet</a>
                      </span>
                    </p>
                  ))}
                </div>
              )}
              <div className="card">
                <h3>Your details</h3>
                <div className="meta-row">
                  <Icon name="users" size={16} />
                  <span className="small">
                    <span className={"badge " + me.role}>{me.role}</span>{" "}
                    {me.grade ? ` ${me.grade}` : ""}
                  </span>
                </div>
                <div className="meta-row">
                  <Icon name="book" size={16} />
                  <span className="small">{me.subjects.join(", ")}</span>
                </div>
                <div className="meta-row">
                  <Icon name="globe" size={16} />
                  <span className="small">{me.languages.join(", ")}</span>
                </div>
                <div className="meta-row">
                  <Icon name="clock" size={16} />
                  <span className="small">{me.slots.join(", ")}</span>
                </div>
              </div>
            </div>
          ) : tab === "match" ? (
            <Match
              db={db}
              me={me}
              onRequest={(tutorId, subject) => update(addRequest(db, { studentId: me.id, tutorId, subject }))}
              onRespond={(id, status) => update(setRequestStatus(db, id, status))}
            />
          ) : tab === "sessions" ? (
            <Sessions
              db={db}
              me={me}
              onSchedule={(s) => update(addSession(db, s))}
              onComplete={(id) => update(setSessionStatus(db, id, "completed"))}
              onCancel={(id) => update(setSessionStatus(db, id, "cancelled"))}
              onNote={(id) => setNoteSession(db.sessions.find((x) => x.id === id) ?? null)}
            />
          ) : tab === "progress" ? (
            <Notes db={db} me={me} session={null} onSave={(n) => update(addNote(db, n))} onClose={() => {}} />
          ) : (
            <Impact db={db} />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

function Header({ me, onSignOut }: { me: Profile | null; onSignOut: () => void }) {
  return (
    <header className="top">
      <div className="brand">
        <span className="logo">
          <Icon name="bridge" size={22} />
        </span>
        <span>StudyBridge</span>
      </div>
      {me && (
        <div className="who">
          <span className={"badge " + me.role}>{me.role}</span>
          <span>{me.name}</span>
          <button className="link" onClick={onSignOut} title="Sign out">
            <Icon name="logout" size={18} />
          </button>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <p className="muted small">
        StudyBridge - connecting volunteer tutors with students who need them most. Built with AWS Amplify.
      </p>
    </footer>
  );
}
