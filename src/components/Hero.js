import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-wrapper">
          <h1>Find Your Dream Property</h1>
          <p>Discover thousands of verified properties. Find your perfect home today.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Search Properties</button>
            <button className="btn btn-secondary">List Property</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;