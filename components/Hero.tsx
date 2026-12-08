export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="stage">
          <div className="statline">
            <div className="bar" aria-hidden="true"></div>
            <div>
              <div className="stat">3+</div>
            </div>
            <em className="mono">Products,<br />built end to end</em>
          </div>

          <div className="hero-bflies" aria-hidden="true">
            <canvas className="hbf hbf-r"></canvas>
          </div>

          <div className="arch-wrap">
            <div className="arch-outline" aria-hidden="true"></div>
            <div className="arch">
              <img src="/assets/img/portrait.webp" alt="Portrait of Walaa Mahmoud" width="600" height="600" />
            </div>
            <canvas className="hbf hbf-l" aria-hidden="true"></canvas>
          </div>

          <h1 className="name" id="heroName" tabIndex={-1}>Walaa Mahmoud</h1>
          <p className="role mono">Full-stack developer · Cairo, EG</p>
          <div className="chips">
            <span className="chip">Laravel</span><span className="chip">React</span><span className="chip">Node</span><span className="chip">MySQL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
