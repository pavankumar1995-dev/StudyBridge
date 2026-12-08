import type { DB, Profile, MatchRequest, Session, ProgressNote } from "./types";
import { seedDB } from "./seed";

const KEY = "studybridge-db-v1";

export function loadDB(): DB {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as DB;
  } catch {
    /* fall through to seed */
  }
  saveDB(seedDB);
  return seedDB;
}

export function saveDB(db: DB) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function addProfile(db: DB, p: Omit<Profile, "id" | "createdAt">): DB {
  const profile: Profile = { ...p, id: uid(p.role === "tutor" ? "t" : "s"), createdAt: Date.now() };
  return { ...db, profiles: [...db.profiles, profile] };
}

export function addRequest(db: DB, r: Omit<MatchRequest, "id" | "createdAt" | "status">): DB {
  const req: MatchRequest = { ...r, id: uid("r"), status: "pending", createdAt: Date.now() };
  return { ...db, requests: [...db.requests, req] };
}

export function setRequestStatus(db: DB, id: string, status: MatchRequest["status"]): DB {
  return {
    ...db,
    requests: db.requests.map((r) => (r.id === id ? { ...r, status } : r)),
  };
}

export function addSession(db: DB, s: Omit<Session, "id" | "createdAt" | "status" | "meetLink">): DB {
  const session: Session = {
    ...s,
    id: uid("se"),
    status: "scheduled",
    meetLink: `https://meet.google.com/${Math.random().toString(36).slice(2, 5)}-${Math.random()
      .toString(36)
      .slice(2, 6)}-${Math.random().toString(36).slice(2, 5)}`,
    createdAt: Date.now(),
  };
  return { ...db, sessions: [...db.sessions, session] };
}

export function setSessionStatus(db: DB, id: string, status: Session["status"]): DB {
  return { ...db, sessions: db.sessions.map((s) => (s.id === id ? { ...s, status } : s)) };
}

export function addNote(db: DB, n: Omit<ProgressNote, "id" | "createdAt">): DB {
  const note: ProgressNote = { ...n, id: uid("n"), createdAt: Date.now() };
  return { ...db, notes: [...db.notes, note] };
}

/** Match score 0-100: subject overlap (50), language overlap (30), slot overlap (20). */
export function matchScore(student: Profile, tutor: Profile): number {
  const subj = student.subjects.some((s) => tutor.subjects.includes(s));
  const lang = student.languages.filter((l) => tutor.languages.includes(l)).length;
  const slot = student.slots.filter((s) => tutor.slots.includes(s)).length;
  return (subj ? 50 : 0) + Math.min(lang, 1) * 30 + Math.min(slot * 10, 20);
}

export function sharedSlot(student: Profile, tutor: Profile): string | null {
  return student.slots.find((s) => tutor.slots.includes(s)) ?? null;
}
