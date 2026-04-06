import React, { useState } from "react";
import "./Contact.css";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      // Pushing formData into a Firestore collection named "inquiries"
      await addDoc(collection(db, "inquiries"), formData);
      setStatus("Message Sent Successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Auto-clear success message after 4 seconds
      setTimeout(() => setStatus(""), 4000);
    } catch (error) {
      console.error("Error adding document: ", error);
      setStatus("Error sending message. Please check your Firebase config.");
    }
  };

  return (
    <div className="contact-page">


      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <div className="badge">✨ GET IN TOUCH</div>
          <h1>
            Contact <span className="highlight">Us</span>
          </h1>
          <p className="hero-description">
            Have a question or a project in mind? We'd love to hear from you.
            Reach out and let's build something amazing together.
          </p>
        </div>
        <div className="contact-hero-image-container">
          <div className="hero-glow"></div>
          <img src="/cta-image.png" alt="Contact Abstract" className="contact-hero-img floating-hero" />
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-container">
        <div className="contact-grid">

          {/* INQUIRY FORM */}
          <div className="contact-form-wrapper glass hover-lift">
            <h2>Send a <span className="highlight">Message</span></h2>

            {status && (
              <p className={`form-status ${status.includes("Error") ? "error" : "success"}`}>
                {status}
              </p>
            )}

            <form className="inquiry-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <input type="text" name="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} />
              </div>
              <div className="input-group">
                <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleChange} />
              </div>
              <div className="input-group">
                <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
              </div>
              <div className="input-group">
                <textarea name="message" placeholder="Your Message" rows="6" required value={formData.message} onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full hover-scale" disabled={status === "Sending..."}>
                {status === "Sending..." ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </div>

          {/* CONTACT INFO & MAP */}
          <div className="contact-info-wrapper">
            <div className="info-cards">
              <div className="info-card glass hover-lift">
                <div className="icon-wrapper">
                  <div className="icon">📍</div>
                </div>
                <div className="info-text">
                  <h4>Location</h4>
                  <p>123 Tech Park, Silicon Valley, India</p>
                </div>
              </div>
              <div className="info-card glass hover-lift">
                <div className="icon-wrapper">
                  <div className="icon">📞</div>
                </div>
                <div className="info-text">
                  <h4>Phone</h4>
                  <p>+91 9921946674</p>
                </div>
              </div>
              <div className="info-card glass hover-lift">
                <div className="icon-wrapper">
                  <div className="icon">✉️</div>
                </div>
                <div className="info-text">
                  <h4>Email</h4>
                  <p>softechsolutions2h@gmail.com</p>
                </div>
              </div>
            </div>

            {/* GOOGLE MAP */}
            <div className="map-container glass hover-lift">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.305935303!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!2e0!3m2!1sen!2sin!4v1712419000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              ></iframe>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
