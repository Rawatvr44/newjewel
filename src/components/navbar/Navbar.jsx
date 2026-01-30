import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const ADMIN_STORAGE = 'imperial_admin_token';

export default function Navbar() {
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    setAdmin(!!localStorage.getItem(ADMIN_STORAGE));
  }, []);

  function handleLogout() {
    localStorage.removeItem(ADMIN_STORAGE);
    setAdmin(false);
    window.location.href = '/';
  }

  return (
    <nav className="nav">
      <div className="nav-container">
        <h1 className="logo"><span id="one">Imperial</span><span id="two">Gold</span></h1>
        <ul className="nav-links">
          <li><Link to="/#home" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>Home</Link></li>
          <li><Link to="/collections">Collections</Link></li>
          <li><Link to="/custom">Custom Design</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/#about" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>About</Link></li>
          <li><Link to="/#contact" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Contact</Link></li>
        </ul>
        <div className="nav-actions">
          <Link to="/#contact" className="nav-btn" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Book Appointment</Link>
          {admin && (
            <>
              <Link to="/admin" className="nav-btn nav-btn-admin">Admin</Link>
              <button type="button" className="nav-btn nav-btn-logout" onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
