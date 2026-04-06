import React from "react";
import { Link } from "react-router-dom";
import "./Portfolio.css";

const projects = [
  {
    title: "HMS (Hospital Management)",
    desc: "A comprehensive digital solution for healthcare providers to manage patient records, appointments, and billing with ease.",
    image: "/services-hero.png",
    tech: ["React", "Node.js", "MongoDB", "Auth0"]
  },
  {
    title: "Inventory Management",
    desc: "Real-time stock tracking and warehouse optimization system with automated alerts and predictive analytics.",
    image: "/cloud.png",
    tech: ["React", "Express", "PostgreSQL", "Docker"]
  },
  {
    title: "AI-based RAG Systems",
    desc: "Intelligent document retrieval and conversational AI systems powered by large language models for enterprise data.",
    image: "/ai.png",
    tech: ["Python", "OpenAI", "Pinecone", "LangChain"]
  },
  {
    title: "College Management Portal",
    desc: "A student-centric platform for academic tracking, course registration, and faculty communication.",
    image: "/web-dev.png",
    tech: ["React", "Firebase", "Tailwind CSS"]
  },
  {
    title: "Premium E-Commerce Shops",
    desc: "High-performance online shopping platforms with seamless payment integration and sophisticated user experiences.",
    image: "/feature.png",
    tech: ["React", "Stripe", "Next.js", "Redux"]
  }
];

const Portfolio = () => {
  return (
    <div className="portfolio-page">


      {/* HERO SECTION */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <div className="badge">✨ SUCCESS STORIES</div>
          <h1>
            Premium <span className="highlight">Projects</span>
          </h1>
          <p className="hero-description">
            Explore our portfolio of high-impact digital solutions built for scalability, 
            performance, and intelligent user interaction.
          </p>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="portfolio-grid">
        {projects.map((project, index) => (
          <div className="project-card glass hover-lift" key={index}>
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} className="project-img" />
              <div className="project-overlay">
                <button className="view-btn">View Details</button>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-card glass">
          <div className="cta-content">
            <h2>Got a big idea?</h2>
            <p>Let's turn your vision into a world-class digital product.</p>
            <Link to="/contact" className="btn btn-primary cta-pulse hover-scale">Start a Project</Link>
          </div>
          <div className="cta-image-wrapper">
            <img src="/cta-image.png" alt="Start a Project" className="cta-image floating-feature" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
