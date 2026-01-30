import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Main Heading and Intro - EXAGGERATED LANGUAGE */}
        <header className="about-header">
          <h1>The Imperial Legacy: A Standard Beyond Gold</h1>
          <p className="intro-text">
            We are not just jewelers; we are the **custodians of a golden era**, dedicated to blending the untouchable reliability of global titans with the intimate soul of bespoke artistry. Our mission is to transform not only raw materials but your very expectations of luxury.
          </p>
        </header>

        {/* Core Pillars Grid - ELABORATED CONTENT */}
        <div className="pillars-grid">
          
          {/* Pillar 1: Partnerships & Trust */}
          <div className="pillar-item">
            <h2 className="pillar-title">👑 Global Trust, Imperial Assurance</h2>
            <div className="gold-line"></div>
            <p>
              We stand as authorized, premier partners to industry giants like **Kalyan Jewellers, Malabar Gold & Diamonds**, and a curated selection of world-renowned luxury houses. This sacred alignment guarantees that every carat and every stone we present carries **uncompromised global certification** and is a true testament to authentic luxury.
            </p>
          </div>

          {/* Pillar 2: Master Craftsmanship */}
          <div className="pillar-item">
            <h2 className="pillar-title">✨ The Unrivaled Masterpiece Finish</h2>
            <div className="gold-line"></div>
            <p>
              Our artisans are not merely craftspeople; they are **generational masters**. They employ time-honored techniques blended with the most advanced European technology to achieve the signature **Imperial Finish**. This means flawless setting, mirror-like polishing, and structural integrity that elevates your jewelry into an enduring heirloom.
            </p>
          </div>

          {/* Pillar 3: Gold Transformation Service */}
          <div className="pillar-item">
            <h2 className="pillar-title">🔄 The Art of Bespoke Rebirth</h2>
            <div className="gold-line"></div>
            <p>
              Our most distinctive service is the alchemy of transformation. Bring us your **raw gold, bullion, or forgotten heirloom jewelry**, and watch us expertly refine, melt, and reform it into a spectacular, new, bespoke design. It is sustainable luxury, preserving sentimental value while radically upgrading your style.
            </p>
          </div>

        </div>
        
        {/* NEW SECTION: Commitment to Excellence - FILLS VERTICAL SPACE */}
        <div className="commitment-section">
            <h2>Our Unwavering Commitment</h2>
            <ul className="commitment-list">
                <li>
                    <strong>Absolute Purity</strong>
                    We guarantee the purity and weight of every gram, certified and transparently documented.
                </li>
                <li>
                    <strong>Design Transparency</strong>
                    From initial sketch to final CAD model, you are involved in every phase of the creation process.
                </li>
                <li>
                    <strong>Lifetime Service</strong>
                    Our relationship extends far beyond the sale; we offer full maintenance and service for the lifetime of your Imperial Gold piece.
                </li>
            </ul>
        </div>


        {/* Call to Action Banner - DRAMATIC DESIGN */}
        <div className="about-cta-banner">
          <h3>Ready to Begin Your Bespoke Imperial Journey?</h3>
          <a href="#contact" className="cta-button">Design Consultation</a>
        </div>
      </div>
    </section>
  );
}