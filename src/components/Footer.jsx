import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="brand-col">
          <div className="brand brand-lg">Happy Interview</div>
          <p className="foot-desc">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>
        <div className="links-col">
          <h4>About</h4>
          <ul>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Help &amp; Supports</a></li>
          </ul>
        </div>
        <div className="links-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">How we work</a></li>
            <li><a href="#">Terms of service</a></li>
            <li><a href="#">Subscription</a></li>
            <li><a href="#">Feedback</a></li>
          </ul>
        </div>
        <div className="contact-col">
          <h4>Contact Us</h4>
          <address>
            Akshya Nagar 1st Block 1st Cross, Rammurthy nagar, Bangalore-560016<br />
            +1 202-918-2132<br />
            happyinterview@mail.com<br />
            www.happyinterview.com
          </address>
        </div>
      </div>
    </footer>
  );
};

export default Footer;