import {
  BookOpen,
  Users,
  Globe,
  Calendar,
  PenLine,
  Sparkles,
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
  Video,
  LogOut,
  Home,
  BarChart3,
} from "lucide-react";

// Lucide icon set (ISC license) + one custom bridge mark drawn for StudyBridge.
const map = {
  book: BookOpen,
  users: Users,
  globe: Globe,
  calendar: Calendar,
  note: PenLine,
  spark: Sparkles,
  arrow: ArrowRight,
  check: Check,
  clock: Clock,
  message: MessageCircle,
  video: Video,
  logout: LogOut,
  home: Home,
  chart: BarChart3,
} as const;

export type IconName = keyof typeof map | "bridge";

function BridgeMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 19h18" />
      <path d="M5 19v-4" />
      <path d="M19 19v-4" />
      <path d="M12 6c-4 0-7 4-7 9h14c0-5-3-9-7-9z" />
      <path d="M9 15v-3" />
      <path d="M15 15v-3" />
    </svg>
  );
}

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  if (name === "bridge") return <BridgeMark size={size} />;
  const Cmp = map[name];
  return <Cmp size={size} strokeWidth={2} aria-hidden="true" />;
}
