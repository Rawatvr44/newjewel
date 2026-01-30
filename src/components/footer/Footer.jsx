import React from 'react';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Column 1: Brand & Contact Info */}
        <div className="footer-col brand-info">
          <div className="footer-logo">Imperial<span>Gold</span></div>
          <p className="description">
            The custodians of a golden era, blending global trust with bespoke artisanry.
          </p>
          <p className="contact-detail">
            <span className="gold-text"></span> 45 Park Lane, Mayfair, London W1J 7AD
          </p>
          <p className="contact-detail">
            <span className="gold-text"></span> +44 20 7123 4567
          </p>
          <p className="contact-detail">
            <span className="gold-text"></span> <a href="mailto:contact@imperialgold.com">contact@imperialgold.com</a>
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col links-group">
          <h3 className="footer-heading">Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#collections">Collections</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#pricing">Pricing Guide</a></li>
          </ul>
        </div>

        {/* Column 3: Services & Support */}
        <div className="footer-col links-group">
          <h3 className="footer-heading">Client Services</h3>
          <ul>
            <li><a href="#contact">Book Consultation</a></li>
            <li><a href="#custom">Gold Transformation</a></li>
            <li><a href="/warranty">Warranty & Care</a></li>
            <li><a href="/shipping">Shipping Policy</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>

        {/* Column 4: Location Map */}
        <div className="footer-col map-section">
          <h3 className="footer-heading">Visit Our Showroom</h3>
          <p className="map-description">
            Experience our pieces in person at our flagship London location.
          </p>
          {/* Note: Use a real Google Maps embed for production */}
          <div className="map-embed">
            <iframe
              title="Imperial Gold Showroom Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.4633758257216!2d-0.154948884067303!3d51.5202611796395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4e13.1!3m3!1m2!1s0x48761ad582a4d33b%3A0x6e76d9e18b1a84b0!2s45%20Park%20Lane%2C%20London%20W1J%207AD!5e0!3m2!1sen!2suk!4v1634567890123"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Socials */}
        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} Imperial Gold. All Rights Reserved.</p>
          <div className="social-links">
            <a href="https://instagram.com" aria-label="Instagram"><i className="fab fa-instagram"></i> Instagram</a>
            <a href="https://facebook.com" aria-label="Facebook"><i className="fab fa-facebook"></i> Facebook</a>
            <a href="https://pinterest.com" aria-label="Pinterest"><i className="fab fa-pinterest"></i> Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
}