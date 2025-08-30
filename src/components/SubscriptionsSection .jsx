import React from 'react';
import free_icon from '../assets/free_icon.png'
import monthly_logo from '../assets/monthly_logo.png'
import anually_logo from '../assets/anually_logo.png'
const SubscriptionsSection = () => {
  return (
    <section id="subscriptions" className="section pricing">
      <h2 className="section-title brown">Subscriptions</h2>
      <p className="section-desc gray">Simple and transparent pricing for everyone</p>

      <div className="pricing-grid">
        <article className="card card-free">
          <div className="plan-head">

            <div className="plan-icon plan-icon--free">
              <img src={free_icon}></img>
              Free Plan</div>
            <div className="plan-name"></div>
          </div>
          <div className="plan-price">
            <span className="amount">$0</span>
            <span className="per">/month</span>
          </div>
          <a href="#" className="btn btn-primary">Get Started</a>
          <ul className="plan-features">
            <li>Evaluate Feature</li>
            <li>Secure streaming</li>
            <li>P2P support</li>
          </ul>
        </article>

        <article className="card card-pro-annual">
          <div className="plan-head">
            <div className="plan-icon plan-icon--pro2">
              <img src={anually_logo} alt="anually plan logo here" />
              Pro Plan (Annually)</div>
            <div className="plan-name"></div>
          </div>
          <div className="plan-price">
            <span className="amount">$25</span>
            <span className="per">/month</span>
          </div>
          <a href="#" className="btn btn-primary">Get Started</a>
          <ul className="plan-features">
            <li>Unlimited yearly usage</li>
            <li>Solving and debugging</li>
            <li>Most powerful agent models</li>
            <li>24/7 customer support</li>
          </ul>
        </article>

        <article className="card card-pro-monthly">
          <div className="plan-head">
            <div className="plan-icon plan-icon--pro1">
              <img src={monthly_logo} alt="monthly plan logo here" />
              Pro Plan (Monthly)</div>
            <div className="plan-name"></div>
          </div>
          <div className="plan-price">
            <span className="amount">$60</span>
            <span className="per">/month</span>
          </div>
          <a href="#" className="btn btn-primary">Get Started</a>
          <ul className="plan-features">
            <li>Screen Sharing</li>
            <li>Active Tab Detection</li>
            <li>Solution Reasoning</li>
            <li>Webcam Monitoring</li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default SubscriptionsSection;