'use client';

import React from 'react';

const FeaturedProductSlider = () => {
  const images = [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500&auto=format&fit=crop',
  ];

  // Seamless infinite scroll ke liye images ko duplicate karte hain
  const allImages = [...images, ...images];

  return (
    <div className="featured-product-slider-wrapper">
      <style jsx>{`
        .featured-product-slider-wrapper {
          overflow: hidden;
          width: 100%;
          margin: 20px 0;
          position: relative;
          background-color: #f8f9fa; /* Thoda background color */
          padding: 15px 0;
        }

        .slider-track {
          display: flex;
          /* Animation duration adjust karein 'dheere dheere' ke liye */
          animation: slide-infinite 40s linear infinite;
          width: max-content;
        }

        .slider-item {
          flex-shrink: 0;
          /* Default: bade screens par 4 images dikhayenge */
          width: 25vw;
          box-sizing: border-box;
          padding: 0 10px; /* Images ke beech space */
        }

        .slider-item img {
          width: 100%;
          height: 200px; /* Sabhi images ke liye fixed height */
          object-fit: cover;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Thoda shadow */
        }

        /* Keyframe animation for infinite sliding */
        @keyframes slide-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%); /* Seamless infinite loop */
          }
        }

        /* Responsive adjustments */
        @media (max-width: 1200px) {
          .slider-item {
            width: 33.33vw; /* Large desktops par 3 images */
          }
        }

        @media (max-width: 992px) {
          .slider-item {
            width: 50vw; /* Tablets par 2 images */
          }
        }

        @media (max-width: 768px) {
          .slider-item {
            width: 100vw; /* Mobile par 1 image */
          }
        }
      `}</style>
      <div className="slider-track">
        {allImages.map((src, index) => (
          <div key={index} className="slider-item">
            <img src={src} alt={`Featured Product ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProductSlider;