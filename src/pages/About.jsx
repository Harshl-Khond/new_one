import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">


      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <div className="badge">✨ GET TO KNOW US</div>
          <h1>
            Driven By <br/><span className="highlight">Innovation</span>
          </h1>
          <p className="hero-description">
            We build innovative, scalable, and intelligent software solutions 
            designed to accelerate your business growth and transform industries.
          </p>
        </div>
        <div className="about-hero-image-container">
          <div className="hero-glow"></div>
          <img src="/about-hero.png" alt="Corporate Mission" className="about-hero-img floating-hero" />
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="mission-vision">
        <div className="box glass hover-lift">
          <div className="icon-wrapper">
            <div className="icon">🎯</div>
          </div>
          <h3>Our Mission</h3>
          <p>
            To empower businesses by delivering innovative and reliable software
            solutions that drive growth and efficiency.
          </p>
        </div>

        <div className="box glass hover-lift">
          <div className="icon-wrapper">
            <div className="icon">👁️</div>
          </div>
          <h3>Our Vision</h3>
          <p>
            To become a leading global technology company known for excellence,
            innovation, and customer success.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <div className="section-header">
          <span className="subtitle">DIFFERENTIATORS</span>
          <h2>Why Choose <span>Us</span></h2>
        </div>

        <div className="why-grid">
          <div className="why-card glass hover-lift">
            <h3>Expert Team</h3>
            <p>Highly skilled developers and engineers with years of experience.</p>
          </div>

          <div className="why-card glass hover-lift">
            <h3>Modern Tech</h3>
            <p>We leverage the latest tools like AI, Cloud, and DevOps.</p>
          </div>

          <div className="why-card glass hover-lift">
            <h3>Client Focus</h3>
            <p>Your success is our priority. We build relationships, not just code.</p>
          </div>

          <div className="why-card glass hover-lift">
            <h3>Scalability</h3>
            <p>Our solutions are built for high performance and future growth.</p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="team">
        <div className="section-header">
          <span className="subtitle">THE MINDS BEHIND</span>
          <h2>Meet Our <span>Team</span></h2>
        </div>

        <div className="team-grid">
          <div className="team-member glass hover-lift">
            <img src="/avatar-1.png" alt="John Doe" className="member-avatar-img" />
            <h4>John Doe</h4>
            <p>Full Stack Developer</p>
          </div>

          <div className="team-member glass hover-lift">
            <img src="/avatar-2.png" alt="Jane Smith" className="member-avatar-img" />
            <h4>Jane Smith</h4>
            <p>AI Engineer</p>
          </div>

          <div className="team-member glass hover-lift">
            <img src="/avatar-3.png" alt="Alex Johnson" className="member-avatar-img" />
            <h4>Alex Johnson</h4>
            <p>Cloud Architect</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;