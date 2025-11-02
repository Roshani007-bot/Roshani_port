import React from 'react';
import './Hero.css';
import profile from '../assets/images/profile.jpg';

export default function Hero() {
  return (
    <section className="hero">
      <img src={profile} alt="Roshani Gupta" className="hero-img" />
      <h1>Hi, I'm <span>Roshani Kumari Gupta</span></h1>
      <p>Frontend Developer | UI Designer | Tech Enthusiast</p>
      <a href="#projects" className="btn">View My Work</a>
    </section>
  );
}
