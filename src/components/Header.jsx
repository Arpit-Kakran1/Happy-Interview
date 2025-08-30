import React from 'react';
import Navbar from './Navbar';
import '../header.css'

const Header = () => {
  return (
    <section className="hero">
      <Navbar />
      <div className="hero-media"></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h3 className="eyebrow">
          <span className="happy-word">Happy</span> <span className="interview-word">Interview</span> AI
        </h3>
        <h1 className="title">Prep smart. Sip coffee. Ace interviews</h1>
        <p className="subtitle">AI for cheating on your coding Interviews</p>
        <a id="get-started" href="#subscriptions" className="btn btn-primary">Download</a>
      </div>
    </section>
  );
};

export default Header;
