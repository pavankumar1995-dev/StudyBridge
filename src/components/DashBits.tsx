// Dashboard visuals: a compact scene illustration, static chips and a momentum sparkline.
export function DashArt() {
  return (
    <svg className="dash-art" viewBox="0 0 210 120" aria-hidden="true">
      <defs>
        <linearGradient id="daSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf1e0" />
          <stop offset="1" stopColor="#faf6f0" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="210" height="120" rx="16" fill="url(#daSky)" />
      <circle cx="168" cy="32" r="19" fill="#e8890c" />
      <circle cx="168" cy="32" r="27" fill="none" stroke="#e8890c" strokeOpacity="0.35" strokeDasharray="3 5" />
      <ellipse cx="48" cy="26" rx="17" ry="7" fill="#fff" />
      <ellipse cx="76" cy="17" rx="11" ry="5" fill="#fff" />
      <path d="M16 92 Q105 38 194 92" fill="none" stroke="#191c28" strokeWidth="5" strokeLinecap="round" />
      <path d="M16 92 L194 92" stroke="#191c28" strokeWidth="5" strokeLinecap="round" />
      <line x1="58" y1="75" x2="58" y2="92" stroke="#191c28" strokeWidth="4" />
      <line x1="105" y1="65" x2="105" y2="92" stroke="#191c28" strokeWidth="4" />
      <line x1="152" y1="75" x2="152" y2="92" stroke="#191c28" strokeWidth="4" />
      <path d="M48 66 Q78 44 108 58" fill="none" stroke="#e8890c" strokeWidth="2.5" strokeDasharray="1 6" strokeLinecap="round" />
      <circle cx="36" cy="70" r="8.5" fill="#e8890c" />
      <rect x="29" y="77" width="14" height="15" rx="6" fill="#e8890c" />
      <circle cx="120" cy="56" r="8.5" fill="#0e7c6b" />
      <rect x="113" y="63" width="14" height="15" rx="6" fill="#0e7c6b" />
      <path d="M70 52 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 3 -6 z" fill="#e8890c" />
      <path d="M10 92 Q16 86 22 92 M182 92 Q188 86 194 92 M92 98 Q98 92 104 98" fill="none" stroke="#0e7c6b" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Chip({ children, tone }: { children: React.ReactNode; tone?: "teal" | "warm" }) {
  return <span className={"chip static" + (tone === "teal" ? " chip-teal" : tone === "warm" ? " chip-warm" : "")}>{children}</span>;
}

export function Sparkline({ values, labels }: { values: number[]; labels: string[] }) {
  const w = 260, h = 64, pad = 18;
  const max = Math.max(...values, 1);
  const step = (w - pad * 2) / Math.max(values.length - 1, 1);
  const pts = values.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)] as const);
  const line = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = line + ` L${pts[pts.length - 1][0].toFixed(1)} ${h - pad} L${pts[0][0].toFixed(1)} ${h - pad} Z`;
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={"Sessions per week: " + values.join(", ")}>
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e7c6b" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0e7c6b" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sparkFill)" />
      <path d={line} fill="none" stroke="#0e7c6b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="3.4" fill="#fff" stroke="#0e7c6b" strokeWidth="2.2" />
          <text
            x={p[0]}
            y={h - 2}
            textAnchor={i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle"}
            fontSize="8"
            fill="#8a8478"
          >
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function weeklySeries(dates: number[], weeks = 6): { values: number[]; labels: string[] } {
  const now = Date.now();
  const weekMs = 7 * 86400000;
  const values: number[] = [];
  const labels: string[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const start = now - (i + 1) * weekMs;
    const end = now - i * weekMs;
    values.push(dates.filter((d) => d >= start && d < end).length);
    const d = new Date(end);
    labels.push(d.toLocaleDateString("en-IN", { day: "numeric", month: "numeric" }));
  }
  return { values, labels };
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Week strip: today highlighted, a dot on days that have a scheduled slot. */
export function WeekStrip({ slots }: { slots: string[] }) {
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - todayIdx);
  return (
    <div className="week" role="list" aria-label="This week">
      {DAYS.map((d, i) => {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);
        const has = slots.some((s) => s.startsWith(d));
        return (
          <div key={d} role="listitem" className={"week-day" + (i === todayIdx ? " today" : "") + (has ? " has" : "")}>
            <span className="week-name">{d}</span>
            <span className="week-num">{date.getDate()}</span>
            <span className="week-dot" />
          </div>
        );
      })}
    </div>
  );
}

/** Progress ring for a goal. */
export function Ring({ value, goal, label }: { value: number; goal: number; label: string }) {
  const r = 34, c = 2 * Math.PI * r;
  const pct = Math.min(value / goal, 1);
  return (
    <div className="ring-wrap">
      <svg viewBox="0 0 88 88" className="ring" role="img" aria-label={`${value} of ${goal} ${label}`}>
        <circle cx="44" cy="44" r={r} fill="none" stroke="#efe6d8" strokeWidth="9" />
        <circle cx="44" cy="44" r={r} fill="none" stroke="#e8890c" strokeWidth="9" strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`} transform="rotate(-90 44 44)" />
        <text x="44" y="49" textAnchor="middle" fontSize="20" fontWeight="800" fill="#191c28" fontFamily="Fraunces, serif">{value}/{goal}</text>
      </svg>
      <span className="muted small">{label}</span>
    </div>
  );
}
