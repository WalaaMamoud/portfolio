export default function Footer() {
  return (
    <footer className="foot">
      <canvas aria-hidden="true"></canvas>
      <div className="wrap">
        <p className="eyebrow mono">— The end, for now</p>
        <p className="big">Walaa Mahmoud</p>
        <a className="talk" href="#contact">Got an idea? <em>Let's talk</em><span className="arw" aria-hidden="true">↗</span></a>
        <hr />
        <div className="mark" aria-hidden="true">Wm<span>.</span></div>
        <p className="meta mono">Full-stack developer · Cairo, EG · © 2026</p>
        <nav className="links" aria-label="Elsewhere">
          <a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>
          <a href="https://linkedin.com/in/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://wa.me/201033679960" target="_blank" rel="noopener">WhatsApp</a>
          <a href="mailto:your.email@example.com">Email</a>
        </nav>
        <div className="sub">
          <a href="#">Resume / CV</a>
          <a href="#top">Back to top ↑</a>
        </div>
        <p className="note">Email and social links are placeholders for you to fill in.</p>
      </div>
    </footer>
  );
}
