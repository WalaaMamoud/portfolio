export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="logo" aria-label="Walaa Mahmoud, home">Wm<span>.</span></a>
        <div className="nav-right">
          <button className="switch" id="themeBtn" role="switch" aria-checked="false" aria-label="Dark mode">
            <span className="k-ico k-sun" aria-hidden="true">☀</span>
            <span className="k-ico k-moon" aria-hidden="true">☾</span>
            <span className="knob"></span>
          </button>
          <a className="pill" href="#work">Work</a>
          <button className="icon-btn" aria-label="Menu" type="button">
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true"><path d="M0 1h15M0 5.5h11M0 10h15" stroke="currentColor" strokeWidth="1.3"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
