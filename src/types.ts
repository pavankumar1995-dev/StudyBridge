export type Role = "tutor" | "student";

export interface Profile {
  id: string;
  role: Role;
  name: string;
  subjects: string[];
  languages: string[];
  slots: string[];
  grade?: string; // students
  bio: string;
  createdAt: number;
}

export type MatchStatus = "pending" | "accepted" | "declined";

export interface MatchRequest {
  id: string;
  studentId: string;
  tutorId: string;
  subject: string;
  status: MatchStatus;
  createdAt: number;
}

export type SessionStatus = "scheduled" | "completed" | "cancelled";

export interface Session {
  id: string;
  tutorId: string;
  studentId: string;
  subject: string;
  slot: string;
  meetLink: string;
  status: SessionStatus;
  createdAt: number;
}

export interface ProgressNote {
  id: string;
  sessionId: string;
  tutorId: string;
  studentId: string;
  subject: string;
  strengths: string;
  focusAreas: string;
  nextSteps: string;
  createdAt: number;
}

export interface DB {
  profiles: Profile[];
  requests: MatchRequest[];
  sessions: Session[];
  notes: ProgressNote[];
}

export const SUBJECTS = [
  "Mathematics",
  "Science",
  "English",
  "Telugu",
  "Hindi",
  "Social Studies",
  "Coding",
];

export const LANGUAGES = ["Telugu", "Hindi", "English"];

export const SLOTS = [
  "Mon 5:00-6:00 PM",
  "Tue 5:00-6:00 PM",
  "Wed 5:00-6:00 PM",
  "Thu 5:00-6:00 PM",
  "Fri 5:00-6:00 PM",
  "Sat 10:00-11:00 AM",
  "Sun 10:00-11:00 AM",
];

export const GRADES = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
