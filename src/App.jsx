import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">Cloud<span>Deploy.</span></a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#deployment">Deployment</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-button" href="#deployment">Get Started ↗</a>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              CLOUD INFRASTRUCTURE PLATFORM
            </div>
            <h1>Build. Deploy.<br /><span>Scale without limits.</span></h1>
            <p>
              A smarter way to manage modern web applications.
              Deploy faster, monitor performance, and keep everything
              running smoothly with container technology.
            </p>
            <div className="hero-actions">
              <a href="#deployment" className="primary-btn">Explore Dashboard ↗</a>
              <a href="#features" className="secondary-btn">Discover features</a>
            </div>
            <div className="trust">
              <span>●</span> Built with React & Docker
              <span className="separator">|</span> Production ready
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-top">
              <div>
                <small>PROJECT OVERVIEW</small>
                <h3>Production Environment</h3>
              </div>
              <span className="status"><i></i> Operational</span>
            </div>
            <div className="metrics">
              <div className="metric">
                <small>CPU USAGE</small>
                <strong>24.8%</strong>
                <div className="progress"><span style={{width:'25%'}}></span></div>
              </div>
              <div className="metric">
                <small>MEMORY</small>
                <strong>62.4%</strong>
                <div className="progress"><span style={{width:'62%'}}></span></div>
              </div>
            </div>
            <div className="deployment-list">
              <div className="list-heading">ACTIVE SERVICES <span>3 SERVICES</span></div>
              <div className="service"><b className="service-icon blue">R</b><div><strong>React Frontend</strong><small>Web application</small></div><span className="running">Running</span></div>
              <div className="service"><b className="service-icon purple">N</b><div><strong>Nginx Server</strong><small>Web server</small></div><span className="running">Running</span></div>
              <div className="service"><b className="service-icon green">D</b><div><strong>Docker Engine</strong><small>Container runtime</small></div><span className="running">Running</span></div>
            </div>
            <div className="card-footer"><span>● All systems operational</span><span>Live environment</span></div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span>WHY CLOUDDEPLOY</span>
            <h2>Everything you need to deploy.</h2>
            <p>Modern tools for a reliable development and deployment workflow.</p>
          </div>
          <div className="feature-grid">
            <article className="feature">
              <div className="feature-icon">◈</div>
              <h3>Containerized Apps</h3>
              <p>Package applications with Docker for consistent environments and reliable deployment.</p>
            </article>
            <article className="feature">
              <div className="feature-icon">↗</div>
              <h3>Fast Deployment</h3>
              <p>Streamline your release process and move from development to production faster.</p>
            </article>
            <article className="feature">
              <div className="feature-icon">⌘</div>
              <h3>Simple Monitoring</h3>
              <p>Keep track of application health, resource usage, and running services.</p>
            </article>
          </div>
        </section>

        <section className="deployment" id="deployment">
          <div>
            <span className="eyebrow">READY FOR DEPLOYMENT</span>
            <h2>Your next deployment<br />starts here.</h2>
            <p>This React application is containerized and served through a production Nginx server.</p>
          </div>
          <div className="deploy-status"><span className="live-dot"></span><div><strong>Application status</strong><small>Frontend interface is running</small></div><b>ONLINE</b></div>
        </section>
      </main>

      <footer id="about">
        <a className="brand" href="#">Cloud<span>Deploy.</span></a>
        <p>Built with React · Containerized with Docker</p>
        <small>© 2026 CloudDeploy. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App
