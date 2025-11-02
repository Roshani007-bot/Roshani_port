import React from 'react';
import './About.css';
import profile from '../assets/images/profile2.jpg';

export default function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <div className="about-container">
        <div className="about-text">
          <p>
            Hello! I’m <strong>Roshani Kumari Gupta</strong>, a passionate and creative
            <strong> Frontend Developer</strong> who loves turning design ideas into
            beautiful, functional web experiences. I specialize in building responsive,
            user-friendly websites using modern web technologies like
            <strong> HTML, CSS, JavaScript, React, Java, DBMS and DSA</strong>.
          </p>

          

          <div className="about-details">
            <p><strong>🎓 Education:</strong> BTech in Computer Science</p>
            <p><strong>📍 Location:</strong> India</p>
            <p><strong>💬 Languages:</strong> English, Nepali, Hindi</p>
            <p><strong>⚡ Interests:</strong> UI/UX Design, Problem Solving, and Creative Writing</p>
          </div>

          <a href="https://drive.google.com/file/d/1XcSHU5u8FxnAvS2hzyK_aXwZ-5Uyo_G0/view?usp=drive_link" className="btn" download>
            Download Resume
          </a>
        </div>

        <div className="about-image">
          <img src={profile} alt="Roshani Gupta" />
        </div>
      </div>
    </section>
  );
}
