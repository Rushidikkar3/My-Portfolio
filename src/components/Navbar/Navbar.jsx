import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    // close menu when clicking a link on mobile
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#home" className="brand">
          <span className="brand-name">My Portfolio</span>
          <span className="brand-role">Frontend Developer</span>
        </a>

        <button
          className={`menu-toggle ${isOpen ? "active" : ""}`}
          aria-label="Toggle navigation"
          onClick={handleToggle}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <nav className={`nav-links ${isOpen ? "open" : ""}`}>
          <a href="#home" onClick={handleLinkClick}>Home</a>
          <a href="#about" onClick={handleLinkClick}>About</a>
          <a href="#skills" onClick={handleLinkClick}>Skills</a>
          <a href="#projects" onClick={handleLinkClick}>Projects</a>
          <a href="#contact" onClick={handleLinkClick}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
