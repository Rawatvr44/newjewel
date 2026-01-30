import React, { useState, useEffect } from "react";
import RingModel from "./RingModel";
import "./HeroSection.css";

export default function HeroSection() {
  const [slide, setSlide] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 600);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Cycling the slide state: 0 -> 1 -> 2 -> 0
  const goLeft = () => setSlide((prev) => (prev === 0 ? 2 : prev - 1));
  const goRight = () => setSlide((prev) => (prev === 2 ? 0 : prev + 1));

  return (
    <div className="hero-container">
      
      {/* 3D ring model controlled by the slide state */}
      <div className="hero-bg-3d">
        <RingModel slide={slide} />
      </div>

      {/* Dynamic Text positioned relative to the ring's position */}
      <div className="hero-text">

        {/* --- SLIDE 0: PARTNERSHIP TRUST (Ring is on the LEFT) --- */}
        {slide === 0 && (
          // Text is on the RIGHT side of the ring
          <div className="text-right-special">
            <h2 style={{ color: "rgba(255, 197, 52, 1)" }}> Global Partnership, Local Trust</h2>
            <p>
              We are authorized partners with Kalyan Jewellers, Malabar Gold & Diamonds, and other top-tier global jewelers. This collaboration means you have access to the world's most desired collections, all backed by our assurance of quality and authenticity. Shop the best of the best, curated just for you.
            </p>
            <p style={{ marginTop: '15px', color: '#000000ff' }}>
              *Experience the confidence of buying trusted, certified gold.*
            </p>
          </div>
        )}

        {/* --- SLIDE 1: CRAFTSMANSHIP (Ring is CENTERED) --- */}
        {slide === 1 && (
          // Text is on BOTH sides, highlighting precision
          <>
            <div className="text-left">
              <h2 style={{ color: "rgba(255, 197, 52, 1)" }}> Masterful Polishing & Finish</h2>
              <p>
                Our artisans employ state-of-the-art techniques for finishing and polishing. We don't just create jewelry; we ensure every surface shines with a deep, reflective brilliance that only the highest grade of craftsmanship can achieve.
              </p>
              <p style={{ marginTop: '10px' }}>
                *A hallmark of true Imperial Gold quality.*
              </p>
            </div>

            <div className="text-right">
              <h2 style={{ color: "rgb(255, 197, 52, 1)" }}>Intricate Detailing & Setting</h2>
              <p>
                From micro-pavé settings to delicate filigree, our attention to intricate details is uncompromising. We guarantee every stone is securely and beautifully placed, transforming the piece into a stunning work of art built for generations of wear.
              </p>
              <p style={{ marginTop: '10px' }}>
                *Engineered perfection in every facet.*
              </p>
            </div>
          </>
        )}

        {/* --- SLIDE 2: GOLD TRANSFORMATION (Ring is on the RIGHT) --- */}
        {slide === 2 && (
          // Text is on the LEFT side of the ring
          <div className="text-left-special ">
            <h2 style={{ color: "rgb(255, 197, 52, 1)" }}> Bespoke Gold Transformation Service</h2>
            <p>
              Unlock the value of your existing assets. We specialize in taking your raw gold, bullion, or old, outdated jewelry and masterfully melting, refining, and reforming it into any contemporary or traditional design you choose. You pay only for the design and craftsmanship.
            </p>
            <p style={{ marginTop: '15px' }}>
              *Preserve your gold's value while updating your personal style.*
            </p>
          </div>
        )}
      </div>

      {/* Arrows */}
      <button className="arrow left-arrow" onClick={goLeft}>❮</button>
      <button className="arrow right-arrow" onClick={goRight}>❯</button>
      
      {/* Optional: Add a subtle label/indicator */}
      <div className="slide-labels">
        {slide === 0 && "Global Partner Collections"}
        {slide === 1 && "The Art of Master Craftsmanship"}
        {slide === 2 && "Personalized Gold Redesign"}
      </div>
      
    </div>
  );
}