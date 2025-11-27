import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="about-header">
          <p className="about-kicker">Who I Am</p>
          <h2>About Me</h2>
          <p className="about-intro">
            I am a passionate software developer focused on building clean,
            scalable web applications and intelligent systems.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <h3>Background</h3>
            <p>
              I work across the full stack with React, Node.js, and Python,
              and enjoy solving real-world problems using AI/ML and
              computer vision.
            </p>
          </div>

          <div className="about-card">
            <h3>What I Do</h3>
            <ul>
              <li>Design and build responsive web apps</li>
              <li>Develop APIs and backend services</li>
              <li>Implement AI/ML models into products</li>
              <li>Optimize performance and UX</li>
            </ul>
          </div>

          <div className="about-details">
            <div>
              <span className="label">Experience</span>
              <span className="value">Fresher / Entry-level</span>
            </div>
            <div>
              <span className="label">Location</span>
              <span className="value">Your City, Your Country</span>
            </div>
            <div>
              <span className="label">Preferred Role</span>
              <span className="value">Frontend / Full‑Stack Developer</span>
            </div>
            <div>
              <span className="label">Looking For</span>
              <span className="value">Internship / Full‑time / Freelance</span>
            </div>
          </div>
        </div>

        <div className="about-tech">
          <p className="about-tech-title">Tech & Tools</p>
          <div className="about-tags">
            <span>JavaScript</span>
            <span>React.js</span>
            <span>MERN Stack</span>
            <span>Python</span>
            <span>AI / ML</span>
            <span>OpenCV</span>
            <span>Git & GitHub</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
