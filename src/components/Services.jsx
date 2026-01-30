import React from 'react';
import './Services.css';

const SERVICES = [
  {
    title: 'Professional Appraisals',
    desc: 'Get certified valuations for insurance, resale, or estate planning. Our experts provide detailed reports with current market values for gold and gemstone jewellery.',
    icon: '📋',
  },
  {
    title: 'Repair & Restoration',
    desc: 'From clasp replacement to full restoration of heirloom pieces. We use traditional and modern techniques to bring your jewellery back to life.',
    icon: '🔧',
  },
  {
    title: 'Custom Design Consultation',
    desc: 'One-on-one sessions with our designers to sketch, refine, and plan your bespoke piece. From concept to final CAD, we guide you every step.',
    icon: '✏️',
  },
  {
    title: 'Resizing & Alterations',
    desc: 'Rings, bangles, and chains resized to your exact fit. Quick turnaround with no compromise on finish or strength.',
    icon: '📐',
  },
  {
    title: 'Polishing & Maintenance',
    desc: 'Deep cleaning, rhodium plating, and mirror polish to restore shine. We recommend annual check-ups for settings and clasps.',
    icon: '✨',
  },
  {
    title: 'Lifetime Service Guarantee',
    desc: 'Every Imperial Gold piece comes with our lifetime care promise: free cleaning, minor adjustments, and expert advice for as long as you own it.',
    icon: '🛡️',
  },
  {
    title: 'Insurance Documentation',
    desc: 'We provide photographs, weight certificates, and valuation reports to simplify insurance claims and keep your pieces properly covered.',
    icon: '📄',
  },
  {
    title: 'Gold Transformation',
    desc: 'Turn old gold, bullion, or unworn pieces into new designs. We melt, refine, and craft your metal into something you will love to wear.',
    icon: '🔄',
  },
];

export default function Services() {
  return (
    <div className="services-page">
      <header className="services-header">
        <h1>Client Services & Care</h1>
        <p>Appraisals, repair, maintenance, and lifetime guarantees for your Imperial Gold possessions.</p>
      </header>
      <section className="services-grid">
        {SERVICES.map((s, i) => (
          <article key={i} className="service-card">
            <span className="service-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </section>
      <section className="services-cta">
        <p>Book an appointment for any of these services.</p>
        <a href="/#contact" className="services-cta-btn">Book Appointment</a>
      </section>
    </div>
  );
}
