import React from 'react';

const NewsletterSection = () => {

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form submitted!");
  };

  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <div className="nl-copy">
          <h3 className="kicker">Subscribe to get the Latest News</h3>
        </div>
        <form className="nl-form" onSubmit={handleSubmit}>
          <input type="email" placeholder="Enter your mail" aria-label="Email" />
          <button type="submit" className="btn btn-accent">Subscribe</button>
        </form>
        <div className="nl-copy">
          <p className="section-desc">Don’t miss out on our latest news, updates, tips and special offers</p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;