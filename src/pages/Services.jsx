import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const servicesData = [
  {
    title: "Web Development",
    desc: "We build fast, scalable, and responsive web applications.",
    problem: "Businesses struggle with slow and outdated websites.",
    solution: "We create modern UI with React, optimized backend APIs.",
    tech: ["React", "Spring Boot", "Node.js"],
    image: "/web-dev.png"
  },
  {
    title: "AI Solutions",
    desc: "Smart AI systems to automate your business.",
    problem: "Manual processes reduce efficiency and increase cost.",
    solution: "We build AI models for automation, prediction, and analytics.",
    tech: ["Python", "Machine Learning", "TensorFlow"],
    image: "/ai.png"
  },
  {
    title: "Cloud & DevOps",
    desc: "Deploy and scale applications efficiently.",
    problem: "Apps fail under high traffic and poor deployment.",
    solution: "We use cloud infrastructure with CI/CD pipelines.",
    tech: ["AWS", "Docker", "Kubernetes"],
    image: "/cloud.png"
  },
  {
    title: "Mobile App Development",
    desc: "Build cross-platform mobile apps.",
    problem: "Businesses lack mobile presence.",
    solution: "We develop Android & iOS apps with smooth performance.",
    tech: ["React Native", "Flutter"],
    image: "/web-dev.png" // Reused due to rate limit
  }
];

const Services = () => {
  return (
    <div className="services-page">

      {/* HERO */}
      <section className="services-hero">
        <div className="services-hero-content">
          <div className="badge">✨ COMPREHENSIVE EXPERTISE</div>
          <h1>
            Our <span className="highlight">Services</span>
          </h1>
          <p className="hero-description">
            We deliver high-quality, intelligent software solutions tailored to your unique scaling needs. Experience the future of digital product delivery.
          </p>
        </div>
        <div className="services-hero-image-container">
          <div className="hero-glow"></div>
          <img src="/services-hero.png" alt="Services Ecosystem" className="services-hero-img floating-hero" />
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="services-container">
        {servicesData.map((service, index) => (
          <div className="service-card glass hover-lift" key={index}>
            <div className="service-icon-wrapper">
              <img src={service.image} alt={service.title} className="service-icon" />
            </div>
            <h2>{service.title}</h2>
            <p className="desc">{service.desc}</p>

            <div className="details">
              <p><strong className="highlight">Problem:</strong> {service.problem}</p>
              <p><strong className="highlight">Solution:</strong> {service.solution}</p>
            </div>

            <div className="tech">
              {service.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="cta-card glass">
          <h2>Have a project in mind?</h2>
          <p>Let's align your technology stack with your business vision.</p>
          <Link to="/contact" className="btn btn-primary cta-pulse hover-scale">Contact Us Today</Link>
        </div>
      </section>

    </div>
  );
};

export default Services;