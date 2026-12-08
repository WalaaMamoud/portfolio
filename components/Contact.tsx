export default function Contact() {
  return (
    <section className="contact" id="contact" data-butterflies>
      <canvas aria-hidden="true"></canvas>
      <div className="wrap">
        <div className="c-grid">
          <div>
            <p className="c-eyebrow mono">— Say hello</p>
            <h2 className="c-title">Tell me what<br />you're building.</h2>
            <p className="c-lede">A project, a role, or a question about how something was built. It comes straight to my inbox and I answer it myself.</p>
            <div className="c-badge">
              <img src="/assets/img/portrait.webp" alt="Walaa Mahmoud" width="600" height="600" loading="lazy" />
            </div>
            <p className="c-side-note">Prefer WhatsApp? <a href="https://wa.me/201033679960?text=Hi%20Walaa%2C%20I%20found%20your%20portfolio%20and%20wanted%20to%20say%20hello." target="_blank" rel="noopener">Message me directly</a></p>
          </div>

          <div className="form-card">
            <form id="contactForm" noValidate>
              <div className="field">
                <label htmlFor="cf-name">Your name</label>
                <input id="cf-name" name="name" type="text" autoComplete="name" aria-describedby="cf-name-err" placeholder="Nour Hassan" />
                <p className="err" id="cf-name-err" role="alert"></p>
              </div>
              <div className="field">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" aria-describedby="cf-email-err" placeholder="you@example.com" />
                <p className="err" id="cf-email-err" role="alert"></p>
              </div>
              <div className="field">
                <label htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" aria-describedby="cf-message-err" placeholder="A few lines about the project, the timeline, and what you need."></textarea>
                <p className="err" id="cf-message-err" role="alert"></p>
              </div>
              <div className="hp" aria-hidden="true">
                <label htmlFor="cf-company">Company</label>
                <input id="cf-company" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <button className="send" id="cf-send" type="submit">Send message</button>
              <p className="status" id="cf-status" role="status" aria-live="polite"></p>
            </form>
            <div className="sent-panel" id="cf-sent" tabIndex={-1}>
              <h3>Message sent</h3>
              <p>Thank you. It is in my inbox and I will reply to the address you gave me.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
