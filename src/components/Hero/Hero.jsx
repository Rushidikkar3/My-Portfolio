import React from "react";
import profile from "../../assets/profile.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-content glass-card">
          <p className="hero-badge">Open to Opportunities</p>
          <h1 className="hero-title">
            Hello, I'm <span>Rushikesh</span>
          </h1>
          <p className="hero-subtitle">
            Software Developer · React.js · Python · MERN Stack
          </p>
          <p className="hero-text">
            I build clean, responsive web applications with a focus on
            performance, scalability, and great user experience.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">Hire Me</a>
            <a href="#projects" className="btn-secondary">View Projects</a>
          </div>
          <div className="hero-meta">
            <span>2+ Projects</span>
            <span>Available for Freelance</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-glow" />
          <img src={profile} alt="Rushikesh " className="profile-img" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
