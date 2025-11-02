import React from 'react';
import './Skills.css';

export default function Skills() {
  const technicalSkills = [
    'HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Bootstrap', 'Git & GitHub'
  ];

  const backendSkills = [
    'Node.js', 'Express.js', 'REST APIs', 'MongoDB'
  ];

  const tools = [
    'VS Code', 'Canva', 'Postman'
  ];

  const softSkills = [
    'Problem Solving', 'Time Management', 'Team Collaboration', 'Adaptability', 'Communication'
  ];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <p className="skills-intro">
        I have developed a strong set of technical and soft skills through academic 
        learning, personal projects, and hands-on experience in web development.
      </p>

      <div className="skills-container">

        <div className="skills-category">
          <h3>Frontend Development</h3>
          <ul>
            {technicalSkills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </div>

        <div className="skills-category">
          <h3>Backend & Tools</h3>
          <ul>
            {backendSkills.map((skill, i) => <li key={i}>{skill}</li>)}
            {tools.map((tool, i) => <li key={`tool-${i}`}>{tool}</li>)}
          </ul>
        </div>

        <div className="skills-category">
          <h3>Soft Skills</h3>
          <ul>
            {softSkills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </div>

      </div>
    </section>
  );
}
