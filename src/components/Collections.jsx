import React from 'react';
import GoldGrid from './collections/gold';
import './Collections.css';

export default function Collections() {
  return (
    <div className="collections-page">
      <header className="collections-header">
        <h1>Our Curated Collections</h1>
        <p>Discover our exclusive selection of finished pieces, from traditional sets to modern masterpieces.</p>
        <p className="collections-note">Partnership selections from Kalyan Jewellers and Malabar Gold featured here.</p>
      </header>
      <GoldGrid />
    </div>
  );
}