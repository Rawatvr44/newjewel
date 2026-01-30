import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
    loading: false,
    success: '',
    error: ''
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setForm(prev => ({ ...prev, loading: true, success: '', error: '' }));
    // Call backend
    try {
      const resp = await fetch('https://readljewelvback.onrender.com/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          preferredDate: form.preferredDate,
          preferredTime: form.preferredTime,
          message: form.message
        })
      });
      if (!resp.ok) throw new Error('Server error');
      setForm({
        name: '', email: '', phone: '', preferredDate: '', preferredTime: '', message: '',
        loading: false, success: 'Appointment booked! We will contact you soon.', error: ''
      });
    } catch {
      setForm(prev => ({ ...prev, loading: false, error: 'Failed to book appointment. Try again.' }));
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <header className="contact-header">
          <h1>Connect With Imperial Gold</h1>
          <p className="intro-text">
            Whether you wish to schedule a private design consultation, inquire about our partner collections, or begin your gold transformation, our dedicated team is ready to assist you.
          </p>
        </header>
        <div className="contact-grid">
          <div className="form-column">
            <h2>Book Your Appointment</h2>
            <p className="form-subtext">
              Fill in your details and we’ll confirm your appointment with our experts.
            </p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
              <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
              <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} required />
              <input type="time" name="preferredTime" value={form.preferredTime} onChange={handleChange} required />
              <textarea name="message" placeholder="Message / Requirement (optional)" value={form.message} onChange={handleChange} />
              <button type="submit" className="cta-button" disabled={form.loading}>
                {form.loading ? 'Booking...' : 'Book Appointment'}
              </button>
              {form.success && <div style={{ color: '#C8A951', marginTop: 10 }}>{form.success}</div>}
              {form.error && <div style={{ color: 'tomato', marginTop: 10 }}>{form.error}</div>}
            </form>
          </div>
          <div className="info-column">
            <h2>Our Global Showroom</h2>
            <div className="info-block">
              <h3>📍 Location</h3>
              <p>
                Imperial Gold Showroom<br />
                45 Park Lane, Mayfair<br />
                London, W1J 7AD, UK
              </p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="map-link">View on Map</a>
            </div>
            <div className="info-block">
              <h3>📞 Direct Contact</h3>
              <p>
                Sales & Inquiries: <strong>+44 20 7123 4567</strong><br />
                Bespoke Design: <strong>+44 20 7123 9999</strong>
              </p>
              <p>
                Email: <a href="mailto:contact@imperialgold.com">contact@imperialgold.com</a>
              </p>
            </div>
            <div className="info-block">
              <h3>🕒 Showroom Hours</h3>
              <p>
                Monday - Friday: 10:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: By Appointment Only
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
