export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="sec-head"><h2>Selected work</h2><span>01 — 04</span></div>
        <div className="cards" id="cards" role="region" aria-label="Selected work, four projects" tabIndex={0}>
          <article className="card">
            <div className="k"><span>01 / Client</span><span className="mono">POS</span></div>
            <h3>Tindous</h3>
            <p>A point-of-sale system for a live client: stock, invoices and daily sales in one place.</p>
            <div className="shot"><img src="/assets/img/project-tindous.webp" alt="Tindous POS dashboard" loading="lazy" /></div>
            <div className="tags"><i>Laravel</i><i>MySQL</i><i>Blade</i></div>
          </article>
          <article className="card">
            <div className="k"><span>02 / Team</span><span className="mono">Finance</span></div>
            <h3>Mali</h3>
            <p>Accounts, debts and goals for small businesses, built with a team from the database up.</p>
            <div className="shot"><img src="/assets/img/mali-01-dashboard.webp" alt="Mali dashboard" loading="lazy" /></div>
            <div className="tags"><i>Laravel</i><i>React</i></div>
          </article>
          <a className="card card-link" href="https://taskflow-one-orpin.vercel.app/" target="_blank" rel="noopener noreferrer">
            <div className="k"><span>03 / Product</span><span className="mono">Tasks</span></div>
            <h3>TaskFlow</h3>
            <p>Task boards for small teams: lists, assignment and a clean audit trail.</p>
            <div className="shot"><img src="/assets/img/project-taskflow.webp" alt="TaskFlow dashboard" loading="lazy" /></div>
            <div className="tags"><i>Node</i><i>React</i><i>MySQL</i></div>
          </a>
          <article className="card">
            <div className="k"><span>04 / Product</span><span className="mono">Menus</span></div>
            <h3>QR-Fawran</h3>
            <p>QR menus for restaurants and cafés: each table orders from its own code, and the ticket lands at the cashier.</p>
            <div className="shot"><img src="/assets/img/project-qrfawran.webp" alt="QR-Fawran admin dashboard: orders, menu views, tables and items" loading="lazy" /></div>
            <div className="tags"><i>Next.js</i><i>TypeScript</i><i>MongoDB</i></div>
          </article>
        </div>
        <div className="dots" id="dots" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></div>
      </div>
    </section>
  );
}
