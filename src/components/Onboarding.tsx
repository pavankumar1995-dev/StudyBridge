import type { Profile } from "../types";
import { SUBJECTS, LANGUAGES, SLOTS, GRADES } from "../types";
import { useState } from "react";

interface Props {
  onCreate: (p: Omit<Profile, "id" | "createdAt">) => void;
  existing: Profile[];
  onSignIn: (id: string) => void;
}

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="chip-group">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className={"chip" + (selected.includes(o) ? " chip-on" : "")}
          onClick={() => onToggle(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function Onboarding({ onCreate, existing, onSignIn }: Props) {
  const [role, setRole] = useState<"tutor" | "student">("student");
  const [name, setName] = useState("");
  const [subjects, setSubjects] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [slots, setSlots] = useState<string[]>([]);
  const [grade, setGrade] = useState(GRADES[0]);
  const [bio, setBio] = useState("");
  const [mode, setMode] = useState<"create" | "signin">("create");

  const toggle = (list: string[], set: (v: string[]) => void) => (v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const valid = name.trim() && subjects.length && languages.length && slots.length;

  if (mode === "signin") {
    return (
      <div className="card narrow">
        <h2>Sign in</h2>
        <p className="muted">Pick a profile to continue as (demo accounts included).</p>
        <div className="signin-list">
          {existing.map((p) => (
            <button key={p.id} className="signin-row" onClick={() => onSignIn(p.id)}>
              <span className={"badge " + p.role}>{p.role === "tutor" ? "Tutor" : "Student"}</span>
              <span className="signin-name">{p.name}</span>
              <span className="muted">{p.subjects.join(", ")}</span>
            </button>
          ))}
        </div>
        <button className="link" onClick={() => setMode("create")}>
          New here? Create a profile
        </button>
      </div>
    );
  }

  return (
    <div className="card narrow">
      <h2>Create your profile</h2>
      <div className="role-switch">
        <button className={role === "student" ? "on" : ""} onClick={() => setRole("student")}>
          I need a tutor
        </button>
        <button className={role === "tutor" ? "on" : ""} onClick={() => setRole("tutor")}>
          I want to tutor
        </button>
      </div>

      <label>Full name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={role === "tutor" ? "e.g. Ananya Reddy" : "e.g. Arjun"} />

      {role === "student" && (
        <>
          <label>Class</label>
          <select value={grade} onChange={(e) => setGrade(e.target.value)}>
            {GRADES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </>
      )}

      <label>{role === "tutor" ? "Subjects you teach" : "Subjects you need help with"}</label>
      <ChipGroup options={SUBJECTS} selected={subjects} onToggle={toggle(subjects, setSubjects)} />

      <label>Languages you are comfortable in</label>
      <ChipGroup options={LANGUAGES} selected={languages} onToggle={toggle(languages, setLanguages)} />

      <label>Weekly availability</label>
      <ChipGroup options={SLOTS} selected={slots} onToggle={toggle(slots, setSlots)} />

      <label>{role === "tutor" ? "About you" : "What do you want to achieve?"}</label>
      <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />

      <button
        className="primary block"
        disabled={!valid}
        onClick={() => onCreate({ role, name: name.trim(), subjects, languages, slots, grade: role === "student" ? grade : undefined, bio })}
      >
        Create profile
      </button>
      <button className="link" onClick={() => setMode("signin")}>
        Already have a profile? Sign in
      </button>
    </div>
  );
}
