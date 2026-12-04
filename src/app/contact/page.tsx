import "./contact.css";

/* Contact page.
 *
 * Per design direction §7:
 *   §7.1 — Direct contact block (email, phone, GitHub, LinkedIn).
 *   §7.2 — Visual form placeholder with disabled submit.
 *   §7.3 — maxLength attributes from proposed limits (pending Director confirmation, QA Q-04).
 *   §7.4 — Validation: client-side only, no backend yet.
 *   §7.5 — Privacy note: no data retention promise.
 *   §7.6 — Phone and email must NOT appear in metadata or structured data.
 *
 * Phone and email are verbatim per docs/product/requirements.md §4.1.
 * No form submission logic — visual placeholder only.
 */
export default function Contact() {
  return (
    <section aria-label="Contact">
      <h1 className="title">Contact</h1>

      {/* Direct contact block */}
      <section className="contactBlock">
        <p className="contactLabel">Direct contact</p>

        <div className="contactItems">
          <a
            href="mailto:peaceoigoga77@gmail.com"
            rel="noopener noreferrer"
            className="contactItem"
          >
            <span className="contactLabel">Email</span>
            <span className="contactValue">
              peaceoigoga77@gmail.com
            </span>
          </a>

          <span className="contactItem">
            <span className="contactLabel">Phone</span>
            <span className="contactValue">
              09160652443
            </span>
          </span>

          <a
            href="https://github.com/onma77"
            rel="noopener noreferrer"
            className="contactItem"
            target="_blank"
          >
            <span className="contactLabel">GitHub</span>
            <span className="contactValue sr-only">
              GitHub profile (opens in new tab)
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/peace-oigoga-9b7ba3364/"
            rel="noopener noreferrer"
            className="contactItem"
            target="_blank"
          >
            <span className="contactLabel">LinkedIn</span>
            <span className="contactValue sr-only">
              LinkedIn profile (opens in new tab)
            </span>
          </a>
        </div>
      </section>

      {/* Visual form placeholder */}
      <section className="formSection">
        <p className="formLabel">Message</p>

        <form className="form">
          <label htmlFor="name" className="formLabel">
            Name
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={80}
              className="formInput"
              placeholder="Your name"
            />
          </label>

          <label htmlFor="email" className="formLabel">
            Email
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={254}
              className="formInput"
              placeholder="your@email.example"
            />
          </label>

          <label htmlFor="subject" className="formLabel">
            Subject
            <input
              id="subject"
              name="subject"
              type="text"
              required
              maxLength={120}
              className="formInput"
              placeholder="Brief subject"
            />
          </label>

          <label htmlFor="message" className="formLabel">
            Message
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              maxLength={2000}
              className="formTextarea"
              placeholder="What would you like to ask or tell me?"
            />
          </label>

          <button type="submit" className="submitButton" disabled>
            Send message
          </button>
        </form>

        <p className="privacyNote">
          I read every message. No time promise.
        </p>
      </section>
    </section>
  );
}