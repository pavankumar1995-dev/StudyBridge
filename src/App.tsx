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
  matchScore,
} from "./store";
import Landing from "./components/Landing";
import Onboarding from "./components/Onboarding";
import Match from "./components/Match";
import Sessions from "./components/Sessions";
import Notes from "./components/Notes";
import Impact from "./components/Impact";
import Icon from "./components/Icon";
import { DashArt, Chip, Sparkline, weeklySeries, WeekStrip, Ring } from "./components/DashBits";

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
              <div className="card dash-hero">
                <div className="dash-hero-text">
                  <h2>Namaste, {me.name.split(" ")[0]}</h2>
                  <p className="page-sub">
                    {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
                    {me.role === "tutor" ? " · here is your tutoring day at a glance." : " · here is your learning at a glance."}
                  </p>
                  <div className="chip-row">
                    {me.subjects.map((sub) => <Chip key={sub} tone="teal">{sub}</Chip>)}
                    {me.languages.map((l) => <Chip key={l}>{l}</Chip>)}
                  </div>
                </div>
                <DashArt />
              </div>
              <div className="stat-grid wide">
                <div className="card stat">
                  <span className="stat-icon teal"><Icon name="calendar" size={18} /></span>
                  <span className="stat-num">{upcoming.length}</span>
                  <span className="stat-label">upcoming sessions</span>
                </div>
                <div className="card stat">
                  <span className="stat-icon"><Icon name="users" size={18} /></span>
                  <span className="stat-num">{pendingForMe}</span>
                  <span className="stat-label">{me.role === "tutor" ? "requests waiting" : "pending requests"}</span>
                </div>
                <div className="card stat">
                  <span className="stat-icon teal"><Icon name="note" size={18} /></span>
                  <span className="stat-num">{myNotes.length}</span>
                  <span className="stat-label">progress notes</span>
                </div>
              </div>
              <div className="dash-grid">
              {upcoming.length > 0 && (
                <div className="card">
                  <h3>Next session</h3>
                  {upcoming.slice(0, 1).map((s) => {
                    const partnerId = me.role === "tutor" ? s.studentId : s.tutorId;
                    const partner = db.profiles.find((p) => p.id === partnerId);
                    return (
                      <div key={s.id} className="next-session">
                        <span className={"avatar" + (me.role === "tutor" ? " warm" : "")}>
                          {(partner?.name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </span>
                        <div className="next-session-main">
                          <strong>{s.subject} with {partner?.name || "your match"}</strong>
                          <span className="muted small">{s.slot}</span>
                        </div>
                        <a className="meet-btn" href={s.meetLink}>
                          <Icon name="video" size={16} /> Join on Meet
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="card">
                <h3>Momentum</h3>
                {(() => {
                  const series = weeklySeries(db.sessions.filter((x) => x.tutorId === me.id || x.studentId === me.id).map((x) => x.createdAt));
                  return (
                    <>
                      <Sparkline values={series.values} labels={series.labels} />
                      <p className="muted small">Sessions per week, last 6 weeks.</p>
                    </>
                  );
                })()}
              </div>
              </div>
              <div className="dash-grid">
                <div className="card">
                  <h3>This week</h3>
                  <WeekStrip slots={me.slots} />
                  <p className="muted small">Dots mark your available slots.</p>
                </div>
                <div className="card ring-card">
                  <h3>Session goal</h3>
                  <Ring value={Math.min(mySessions.length, 4)} goal={4} label="sessions booked, goal 4" />
                </div>
              </div>
              <div className="card">
                <h3>{me.role === "student" ? "Suggested tutors" : "Students you could help"}</h3>
                <div className="suggest">
                  {db.profiles
                    .filter((p) => p.role !== me.role)
                    .map((p) => ({ p, score: me.role === "student" ? matchScore(me, p) : matchScore(p, me) }))
                    .filter((x) => x.score > 0)
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 3)
                    .map(({ p, score }) => (
                      <div key={p.id} className="suggest-item">
                        <span className={"avatar" + (p.role === "student" ? " warm" : "")}>{p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                        <div className="suggest-main">
                          <strong>{p.name}</strong>
                          <span className="muted small">{p.subjects.join(", ")} · {p.languages.join(", ")}</span>
                          <span className="bar"><span style={{ width: score + "%" }} /></span>
                        </div>
                        <span className="score">{score}%</span>
                      </div>
                    ))}
                </div>
              </div>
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
          <span className="me-chip"><span className={"avatar" + (me.role === "student" ? " warm" : "")}>{me.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>{me.name}</span>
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
