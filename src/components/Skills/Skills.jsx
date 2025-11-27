import React from "react";
import "./Skills.css";

function Skills() {
  const skillsData = [
    { name: "React.js", category: "Frontend", level: 85 },
    { name: "JavaScript", category: "Frontend", level: 90 },
    { name: "Node.js", category: "Backend", level: 75 },
    { name: "Python", category: "Backend", level: 80 },
    { name: "MongoDB", category: "Database", level: 70 },
    { name: "SQL", category: "Database", level: 75 },
    { name: "C++", category: "Languages", level: 85 },
    { name: "Git", category: "Tools", level: 90 },
    { name: "Docker", category: "Tools", level: 65 }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-inner">
        <div className="skills-header">
          <p className="skills-kicker">What I Bring to the Table</p>
          <h2>Skills & Technologies</h2>
          <p className="skills-intro">
            Proficient in modern web development with strong focus on 
            frontend frameworks, backend services, and database management.
          </p>
        </div>

        <div className="skills-categories">
          {skillsData.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <span className="skill-category">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
