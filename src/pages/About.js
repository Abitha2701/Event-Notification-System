import React from 'react';
import './About.css';

import about1 from '../assets/about1.png';
import about2 from '../assets/about2.jpg';
import about3 from '../assets/about3.webp';
import about4 from '../assets/about4.png';
import Header from '../components/Header';

const About = () => {
  return (
    <div>
        <Header/>
    <section className="container">

      <div className="section-header">
        <h1>About Us</h1>
        <p>Where your passions meet experiences — in real time.</p>
      </div>

      <div className="card">
        <h2>🚀 What We Do</h2>
        <div className="card-content">
          <img src={about1} alt="What We Do" />
          <div className="card-text">
            We’re your personal event radar. Tell us what you're interested in — and we’ll notify you instantly when something exciting is happening.
          </div>
        </div>
      </div>

      <div className="card">
        <h2>💡 Why We Started</h2>
        <div className="card-content">
          <img src={about2} alt="Why We Started" />
          <div className="card-text">
            We were tired of missing the events we’d actually love. So we built Evintviq — a platform where your interests bring the events to you.
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🔔 How It Works</h2>
        <div className="card-content">
          <img src={about3} alt="How It Works" />
          <div className="card-text">
            <ul>
              <li>Create your profile</li>
              <li>Pick your interests</li>
              <li>Get real-time event alerts</li>
              <li>Book. Attend. Repeat.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🌍 Who It's For</h2>
        <div className="card-content">
          <img src={about4} alt="Who It's For" />
          <div className="card-text">
            Whether you're a wanderer, or someone who hates Fear of Missing Out — Evintviq was built with you in mind.
          </div>
        </div>
      </div>

      <div className="cta">
        <h2>👉 Ready to catch what’s next?</h2>
        <a href="/signup">Join Evintviq Today</a>
      </div>
    </section>
    </div>
  );
};

export default About;
