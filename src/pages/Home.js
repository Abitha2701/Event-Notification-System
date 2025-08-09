import React from 'react';
import './Home.css';

// Image Imports
import workshopp from '../assets/image.gif';
import workshop1 from '../assets/workshop1.jpeg';
import workshop2 from '../assets/workshop2.jpeg';
import workshop3 from '../assets/workshop3.jpeg';
import workshop4a from '../assets/wokshop4.jpeg';
import workshop4b from '../assets/workshop4.avif';

import nontechImg from '../assets/nonte.jpg';
import nontech1 from '../assets/nontech-1.jpg';
import nontech2 from '../assets/nontech-2.jpg';
import nontech3 from '../assets/nontech-3.jpg';

import cse from '../assets/cse1.jpg';
import ai from '../assets/ai.jpg';
import it from '../assets/it1.jpg';
import ml from '../assets/ml.jpg';
import biomedical from '../assets/biomedical.jpg';
import biotech from '../assets/biotech.jpg';
import ft from '../assets/ft.jpg';
import Header from '../components/Header';

const Home = () => {
  return (
    <>
    <Header/>
    <div className="hero-header">
       <div className="hero-overlay">
        <h1 className="hero-title">Welcome to EventViq</h1>
        <p className="hero-subtitle">Plan. Manage. Celebrate.</p>
      </div>
      </div>
      <div className="maint-container">
      
        <div className="maint-image">
        
          <img src={workshopp} alt="Workshop Banner" />
        </div>
        <div className="maint-description">
          <h1>Workshop & Webinars</h1>
          <h3>
            Turn curiosity into capability. Our workshops are designed for hands-on learning,
            real-time collaboration, and skill-building that sticks. Whether you're diving into
            design, marketing, entrepreneurship, or the arts — these sessions are crafted to spark
            ideas and sharpen your edge.
          </h3>
          <p>
            💡 Get mentored by industry pros<br />
            🤝 Collaborate with like-minded learners<br />
            🚀 Walk away with actionable skills
          </p>
        </div>
      </div>

      <section className="event-wrapper">
        <h1>WORKSHOP</h1>
        <h2>
          From beginner to advanced, each workshop is an opportunity to grow, create, and elevate
          your journey.
        </h2>
        <div className="eventw-container">
          <div className="event small">
            <img src={workshop1} alt="Design Workshop" />
            <h3>Design Workshop</h3>
            <p>Master the art of modern UI/UX design.</p>
          </div>

          <div className="event small">
            <img src={workshop2} alt="Marketing Webinar" />
            <h3>Marketing Webinar</h3>
            <p>Learn strategies from industry leaders.</p>
          </div>

          <div className="event tall">
            <img src={workshop3} alt="AI Future Summit" />
            <h3>AI Future Summit</h3>
            <p>Join the biggest AI event of the year with top minds shaping the future.</p>
          </div>

          <div className="event small">
            <img src={workshop4a} alt="Dev Bootcamp" />
            <h3>Dev Bootcamp</h3>
            <p>Deep dive into full-stack development in one weekend.</p>
          </div>

          <div className="event small">
            <img src={workshop4b} alt="Innovators Meet" />
            <h3>Innovators Meet</h3>
            <p>Connect, pitch, and collaborate on real-world challenges.</p>
          </div>
        </div>
      </section>

      <div className="main-container">
        <div className="main-image">
          <img src={nontechImg} alt="Non Tech Events Banner" />
        </div>

        <div className="main-description">
          <h1>Non Technical Events</h1>
          <h3>
            Stay ahead of the curve with our tech events – where innovation meets inspiration.
            Whether you're a developer, designer, entrepreneur, or just passionate about the future,
            our tech events bring together the brightest minds in AI, Web3, Cloud, and more.
          </h3>
          <p>
            🎨 Discover creativity<br />
            🎶 Embrace the rhythm<br />
            🌿 Recharge your energy
          </p>
        </div>
      </div>

      <div className="event-container">
        <h1>NON TECH EVENTS</h1>
        <h2>
          Step into a world beyond the screen — where passions come alive and every moment counts.
        </h2>
        <section className="events">
          <div className="event-card">
            <img src={nontech1} alt="Non Tech 1" />
          </div>
          <div className="event-card">
            <img src={nontech2} alt="Non Tech 2" />
          </div>
          <div className="event-card">
            <img src={nontech3} alt="Non Tech 3" />
          </div>
        </section>
      </div>

      <div className="heading">
        <h1>ALL DEPARTMENT EVENTS</h1>
      </div>

      <div className="container mt-5">
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={cse} className="d-block w-100" alt="CSE Event" />
            </div>
            <div className="carousel-item">
              <img src={ai} className="d-block w-100" alt="AI Event" />
            </div>
            <div className="carousel-item">
              <img src={it} className="d-block w-100" alt="IT Event" />
            </div>
            <div className="carousel-item">
              <img src={ml} className="d-block w-100" alt="ML Event" />
            </div>
            <div className="carousel-item">
              <img src={biomedical} className="d-block w-100" alt="Biomedical Event" />
            </div>
            <div className="carousel-item">
              <img src={biotech} className="d-block w-100" alt="Biotech Event" />
            </div>
            <div className="carousel-item">
              <img src={ft} className="d-block w-100" alt="FT Event" />
            </div>
            <div className="carousel-item">
              <img src={ai} className="d-block w-100" alt="AI Repeat" />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>We'd love to connect! Reach us through any of the options below.</p>
        <div className="contact-details">
          <div>
            <i className="fas fa-envelope"></i> contact@evintviq.com
          </div>
          <div>
            <i className="fas fa-phone-alt"></i> +1 (555) 123-4567
          </div>
          <div>
            <i className="fas fa-map-marker-alt"></i> 123 Event Lane, Innovation City
          </div>
        </div>
        <div className="social-icons">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter"></i>
          </a>
        </div>
      </div>
    </>
  );
};

export default Home;