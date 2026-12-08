# StudyBridge

**Every student deserves a tutor who speaks their language.**

StudyBridge matches volunteer tutors with school students in underserved communities by
subject, language (Telugu, Hindi, English) and the hours they actually have free.
Sessions run over Google Meet, and every session ends with a structured progress note so
improvement is visible, not assumed.

Built for the AWS "Amplify Your Ideas" hackathon (category: **Social Good**).

## The problem

In government schools across Telangana, one teacher often handles 40+ students. Private
tuition costs Rs 500-2,000 a month, out of reach for many families. At the same time,
thousands of college students and professionals would happily volunteer an hour a week,
if matching were easy and progress were visible. StudyBridge closes that gap.

## What it does

- **Profiles with real constraints.** Students list subjects they need, the language they
  learn best in, their class, and their weekly free slots. Tutors list what they teach,
  languages, and availability.
- **Matching, not listing.** Every tutor is scored for a student on subject fit (50%),
  shared language (30%) and overlapping time slots (20%). A student in Hyderabad gets a
  tutor who can actually show up, in Telugu, at 5 PM.
- **Sessions over Meet.** One click schedules a session and generates a Google Meet link.
- **Progress notes.** After each session the tutor logs what went well, what needs work,
  and the plan for next time. Students get a progress timeline; the platform gets proof
  of impact.
- **Impact dashboard.** Aggregate stats (sessions completed, subjects, languages, notes
  per session) are computed live from real activity.

## Tech stack

- React 19 + TypeScript + Vite
- No backend in this demo build: state persists in `localStorage` with seeded demo data
- Production target: AWS Amplify (Gen 2) - Auth (Cognito) for profiles, Data (AppSync /
  DynamoDB) for profiles/requests/sessions/notes, Hosting for the app

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Use "Sign in" to explore as a seeded tutor
(Ananya Reddy) or student (Arjun), or create a new profile.

## Project structure

```
src/
  types.ts        data model + constants (subjects, languages, slots)
  store.ts        persistence, matching score, session/note helpers
  seed.ts         demo data (3 tutors, 2 students, 1 accepted match, 1 note)
  App.tsx         shell, navigation, dashboard
  components/
    Landing.tsx     public landing page
    Onboarding.tsx  profile creation + sign in
    Match.tsx       student: scored tutor list / tutor: incoming requests
    Sessions.tsx    scheduling, completion, cancellation
    Notes.tsx       progress note editor + timeline
    Impact.tsx      live community impact stats
```

## Roadmap to production (Amplify)

1. `ampx` Gen 2 backend: Cognito auth replacing demo sign-in
2. Data models: Profile, MatchRequest, Session, ProgressNote with owner-based access rules
3. Meet link generation via Google Calendar API
4. SMS/WhatsApp reminders for sessions (many target families are mobile-first)
5. Safeguarding: tutor verification flow and session reporting

## License

MIT

## Assets and licenses

All third-party assets used in StudyBridge permit commercial and contest use:

| Asset | Source | License |
| --- | --- | --- |
| Fraunces (display font) | Google Fonts | SIL Open Font License 1.1 |
| Inter (UI font) | Google Fonts | SIL Open Font License 1.1 |
| Lucide icons | lucide.dev (via lucide-react) | ISC License |
| Landing hero illustration | Custom SVG drawn for this project (`src/components/HeroArt.tsx`) | Original work, project-owned |
| Bridge logo mark | Custom SVG drawn for this project (`src/components/Icon.tsx`) | Original work, project-owned |

No stock photos, third-party illustrations, or copied design assets are used. All demo
names and profiles in the seed data are fictional.
