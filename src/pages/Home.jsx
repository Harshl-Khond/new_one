import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge">✨ Build Faster, Scale Better</div>
          <h1>
            Empowering Your <br/><span className="highlight">Digital Future</span>
          </h1>
          <p className="hero-description">
            We are a premium software development agency specializing in next-generation web platforms, AI-driven automation, and cloud-native solutions. Ditch the legacy code and elevate your brand.
          </p>

          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary hover-scale">Start a Project</Link>
            <Link to="/services" className="btn btn-outline hover-scale">
              Explore Services <span className="play-icon">▶</span>
            </Link>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">200+</span>
              <span className="stat-text">Projects Shipped</span>
            </div>
            <div className="divider"></div>
            <div className="stat">
              <span className="stat-number">99%</span>
              <span className="stat-text">Client Retention</span>
            </div>
          </div>
        </div>

        <div className="hero-image-container">
          <img src="/hero.png" alt="Futuristic Tech Dashboard" className="hero-img floating-hero" />
          <div className="hero-glow"></div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="partners">
        <p className="partners-title">TRUSTED BY INNOVATIVE TEAMS GLOBALLY</p>
        <div className="partner-logo-wrapper">
          <div className="partner-logo">TechNova</div>
          <div className="partner-logo">CloudSync</div>
          <div className="partner-logo">Nexus AI</div>
          <div className="partner-logo">VertexOS</div>
          <div className="partner-logo">Omega UI</div>
        </div>
      </section>

      {/* NEW FEATURE SECTION */}
      <section className="feature-showcase">
        <div className="feature-image-container">
          <div className="feature-glow"></div>
          <img src="/feature.png" alt="Sleek Mobile App Mockup" className="feature-img floating-feature" />
        </div>
        <div className="feature-content">
          <span className="subtitle">WHY CHOOSE US</span>
          <h2>Crafted for <br/><span>High Performance</span></h2>
          <p className="feature-description">
            Modern applications demand cutting-edge technology. We deliver beautifully designed, hyper-fast mobile and web solutions tailored to dominate your market.
          </p>
          <ul className="feature-list">
            <li><span className="check">✓</span> Pixel-perfect interactive interfaces</li>
            <li><span className="check">✓</span> Extremely scalable & modular architecture</li>
            <li><span className="check">✓</span> Advanced & Intelligent AI integrations</li>
          </ul>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services">
        <div className="section-header">
          <span className="subtitle">OUR EXPERTISE</span>
          <h2>Solutions that <span>Scale</span></h2>
        </div>

        <div className="service-grid">
          <div className="service-card glass hover-lift">
            <div className="service-icon-wrapper">
              <img src="/web-dev.png" alt="Web Development" className="service-icon" />
            </div>
            <h3>Web Development</h3>
            <p>We build highly interactive, responsive web applications using React, Next.js, and modern toolchains.</p>
          </div>

          <div className="service-card glass hover-lift">
            <div className="service-icon-wrapper">
              <img src="/ai.png" alt="AI Solutions" className="service-icon" />
            </div>
            <h3>AI Solutions</h3>
            <p>From predictive models to natural language processing, we integrate intelligent AI directly into your business logic.</p>
          </div>

          <div className="service-card glass hover-lift">
            <div className="service-icon-wrapper">
              <img src="/cloud.png" alt="Cloud & DevOps" className="service-icon" />
            </div>
            <h3>Cloud & DevOps</h3>
            <p>Seamless deployments with automated CI/CD pipelines, Docker, Kubernetes, and scalable AWS infrastructure.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-card glass">
          <div className="cta-content">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's build something extraordinary together. Schedule a free consultation today.</p>
            <Link to="/contact" className="btn btn-primary cta-pulse hover-scale">Get in Touch</Link>
          </div>
          <div className="cta-image-wrapper">
            <img src="/cta-image.png" alt="Transform Business" className="cta-image floating-feature" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;