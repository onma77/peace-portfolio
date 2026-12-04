import "./about.css";

/* About page.
 *
 * Per design direction §4.6:
 *   1. Intro (2–4 sentences)
 *   2. Background — [CONTENT REQUIRED: Director to supply education, training, relevant experience]
 *   3. How I work (3 principles, reused from WorkingApproach)
 *   4. Tools and technologies (verified from inventory)
 *   5. Selected work → /projects
 *   6. Contact → /contact
 *
 * No invented education, employers, years of experience, or credentials.
 */
export default function About() {
  return (
    <section aria-label="About">
      <h1 className="title">About</h1>

      <p className="intro">
        I build small, working software — and I can show you how it works. My career
        has been shaped by backend systems in Python and Go, with a focus on
        reliable, testable designs.
      </p>

      {/* Background — [CONTENT REQUIRED] placeholder */}
      <section className="section">
        <h2 className="subheading">Background</h2>
        <p className="placeholder">
          {/* CONTENT REQUIRED: Background — Director to supply education,
          training, relevant experience. Do not invent education, employers,
          years of experience, or credentials. */}
        </p>
      </section>

      {/* How I work — 3 principles */}
      <section className="section">
        <h2 className="subheading">How I work</h2>

        <ol className="principles">
          <li>
            Write the rules down, then code them — validation rejects bad input
            before it corrupts state.
          </li>
          <li>
            Every system I build has measurable boundaries: deadlines, limits, and
            escalation paths that are explicit.
          </li>
          <li>
            Ship complete, working systems with documented design decisions and a
            test suite that proves they hold.
          </li>
        </ol>
      </section>

      {/* Tools and technologies */}
      <section className="section">
        <h2 className="subheading">Tools and technologies</h2>

        <ul className="tools">
          <li>Python</li>
          <li>Go</li>
          <li>Django</li>
          <li>Next.js</li>
        </ul>
      </section>

      {/* Contact and selected work links */}
      <div className="links">
        <a
          href="/projects"
          rel="noopener noreferrer"
          className="link"
        >
          Selected work
        </a>
        <span className="divider">·</span>
        <a
          href="/contact"
          rel="noopener noreferrer"
          className="link"
        >
          Contact
        </a>
      </div>
    </section>
  );
}