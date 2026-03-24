import './App.css'

const services = [
  'Informative and trust-building company pages',
  'Contact form and lead capture',
  'SEO-ready structure and performance optimization',
]

function App() {
  return (
    <div className="site">
      <header className="hero">
        <div className="container">
          <img src="/assets/logo.jpg" alt="qsdf logo" className="logo" />
          <p className="eyebrow">Healthcare • Starter (1–3 pages)</p>
          <h1>Modern website for qsdf</h1>
          <p className="lead">
            A clean, trustworthy web presence designed to help qsdf present services clearly and convert visitors into qualified leads.
          </p>
          <div className="actions">
            <a href="#contact" className="btn primary">Get in touch</a>
            <a href="#services" className="btn ghost">See services</a>
          </div>
        </div>
      </header>

      <main>
        <section id="services" className="section">
          <div className="container">
            <h2>What this website includes</h2>
            <div className="grid">
              {services.map((item) => (
                <article key={item} className="card">
                  <h3>{item}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section muted">
          <div className="container split">
            <div>
              <h2>Built for credibility and clarity</h2>
              <p>
                Inspired by modern healthcare design standards: simple navigation, accessible typography, and clear calls to action.
              </p>
            </div>
            <ul>
              <li>Responsive layout for mobile and desktop</li>
              <li>Fast loading pages and clean visual hierarchy</li>
              <li>Future-ready for additional pages</li>
            </ul>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact">
            <h2>Contact qsdf</h2>
            <p>Ready to launch in around 2 weeks.</p>
            <a href="mailto:tiboleemans@gmail.com" className="btn primary">tiboleemans@gmail.com</a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
