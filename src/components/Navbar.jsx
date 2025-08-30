import React from 'react';

const Navbar = () => {
  return (
    <header className="nav">
      <div className="brand">HappyInterview</div>
      <nav className="menu">
        <a href="#get-started">Get Started</a>
        <a href="#video-proof">Video Proof</a>
        <a href="#subscriptions">Subscription</a>
        <a href="#feedback">Feedback</a>
      </nav>
      <div className="auth">
        <a href="#login" className="login">Login</a>
        <a href="#signup" className="btn btn-accent btn--sm">SignUp</a>
      </div>
    </header>
  );
};

export default Navbar;