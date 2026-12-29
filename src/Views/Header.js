import React from 'react';
import './Header.css';
import image from '../assets/images/image displayed.png';
import logo from '../assets/images/logos512 (1).png';

const Header = () => {
  return (
    <div className="header-wrapper">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-left">
          <a href="#home" className="logo-link">
            <img src={logo} alt="Brand Logo" className="brand-logo" />
          </a>

          <ul className="nav-links">
            <li><a href="#product">Product</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#templates">Templates</a></li>
            <li><a href="#library">Library</a></li>
          </ul>
        </div>

        <div className="navbar-right">
          <a href="#login" className="login-link">Login</a>
          <button type="button" className="nav-cta-btn">
            Start free trail
          </button>
        </div>
      </nav>

      {/* Hero / Top Fold Section */}
      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            We engage positive<br />
            communication of<br />
            recipients with your<br />
            brand.
          </h1>
          <p className="hero-subtitle">
            Collaborative workspaces for prospects,<br />
            customers, investors, and partners.
          </p>

          <div className="hero-actions">
            <button type="button" className="primary-cta-btn">
              Start free trail
            </button>
            <a href="#talk-to-us" className="secondary-cta-link">
              Talk to us
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <img
            src={image}
            alt="Collaborative workspace illustration"
            className="hero-image"
          />
        </div>
      </header>
    </div>
  );
};

export default Header;