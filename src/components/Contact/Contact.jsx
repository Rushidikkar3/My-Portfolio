import React from "react";
import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="contact-info">
          <p className="contact-kicker">Let’s work together</p>
          <h2>Contact Me</h2>
          <p className="contact-text">
            Have an idea, internship, or freelance opportunity? 
            Drop a message and a short description of your project or role.
          </p>

          <div className="contact-details">
            <div>
              <span className="label">Email</span>
              <span className="value">your.email@example.com</span>
            </div>
            <div>
              <span className="label">Location</span>
              <span className="value">Your City, Your Country</span>
            </div>
            <div>
              <span className="label">Preferred Role</span>
              <span className="value">Frontend / Full‑Stack</span>
            </div>
            <div>
              <span className="label">Response Time</span>
              <span className="value">Within 24–48 hours</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <div className="field">
              <label htmlFor="name">Your Name</label>
              <input id="name" type="text" placeholder="Rushikesh" required />
            </div>
            <div className="field">
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              type="text"
              placeholder="Project inquiry / Internship / Freelance"
            />
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Briefly describe what you’re looking for..."
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
