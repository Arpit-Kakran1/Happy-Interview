import React from 'react';
// import '../card.css'; // We will create this CSS file next
import img1 from '../assets/feature1.png'
import img2 from '../assets/feature2.0.png'
import img3 from '../assets/feature3.png'
import img4 from '../assets/feature4.png'
const featuresData = [
  {
    title: 'Active Tab Detection',
    description: 'Toggle the application window without your cursor losing focus.',
    colorClass: 'light-green',
    icon: img2
  },
  {
    title: 'Solution Reasoning',
    description: 'Every solution is explained step by step, and every line of code comes with comments explaining how it works.',
    colorClass: 'light-green',
    icon: img3
  },
  {
    title: 'Webcam Monitoring',
    description: 'Move the window around to overlay on top of your code editor so your eyes never wander.',
    colorClass: 'light-green',
    icon: img4
  }
];

const FeaturesSection = () => {
  return (
    <section className="features-container">
      <div className="features-header">
        <h2 className="features-title">
          See How we <span className="highlight-green">Guarantee</span> Undetectability
        </h2>
        <p className="features-subtitle">
          Interview Coder is designed for complete stealth - invisible to screen recording, never steals focus, completely undetectable.
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card dark-green">
          <div className="icon-placeholder-1">
            <img src={img1} alt="logo"></img>
          </div>
          <h3 className="card-title">Screen Sharing</h3>
          <p className="card-description">Interview Coder is completely invisible to screen recording software, making it perfect for technical interviews.</p>
        </div>
        {featuresData.map((feature, index) => (
          <div key={index} className={`feature-card ${feature.colorClass}`}>
            <div className="icon-placeholder">
              <img src={feature.icon} alt="logo"></img>
            </div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;