import Icon from "./Icon";
import HeroArt from "./HeroArt";

export default function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-text">
          <span className="kicker">
            <Icon name="spark" size={14} /> Free tutoring, matched by language and time
          </span>
          <h1>
            Every student deserves a tutor who speaks <em>their</em> language.
          </h1>
          <p className="lede">
            StudyBridge matches volunteer tutors with school students in underserved
            communities by subject, language (Telugu, Hindi, English) and the hours they
            actually have free. Sessions run over Google Meet, and every session ends with
            a progress note so improvement is visible, not assumed.
          </p>
          <div className="hero-cta">
            <button className="primary" onClick={onStart}>
              Get started <Icon name="arrow" size={18} />
            </button>
            <a href="#how">How it works</a>
          </div>
        </div>
        <HeroArt />
      </section>

      <section id="how" className="how">
        <h2>How StudyBridge works</h2>
        <p className="muted">
          Three steps between a student who is stuck and a tutor who can actually help.
        </p>
        <div className="how-grid">
          <div className="card">
            <div className="step-icon teal">
              <Icon name="users" size={22} />
            </div>
            <h3>Tell us who you are</h3>
            <p>
              Students list the subjects they struggle with, the language they learn best
              in, and their free hours. Tutors do the same for what they teach.
            </p>
          </div>
          <div className="card">
            <div className="step-icon amber">
              <Icon name="bridge" size={22} />
            </div>
            <h3>Get matched, not listed</h3>
            <p>
              Our matching scores every tutor for subject fit, shared language and
              overlapping time slots, so a student in Hyderabad gets a tutor who can
              actually show up, in Telugu, at 5 PM.
            </p>
          </div>
          <div className="card">
            <div className="step-icon ink">
              <Icon name="note" size={22} />
            </div>
            <h3>Learn, then log it</h3>
            <p>
              Sessions run over Meet. After each one the tutor writes a short note: what
              went well, what needs work, what's next. Parents and students can finally
              see progress.
            </p>
          </div>
        </div>
      </section>

      <section className="why">
        <h2>Why it matters</h2>
        <p>
          In government schools across Telangana, one teacher often handles 40+ students.
          Private tuition costs Rs 500-2,000 a month, out of reach for many families.
          Meanwhile, thousands of college students and professionals would volunteer an
          hour a week if matching were easy and safe. StudyBridge closes that gap, and its
          progress notes turn goodwill into measurable learning.
        </p>
      </section>
    </div>
  );
}
