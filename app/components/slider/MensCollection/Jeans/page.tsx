'use client';

import React from 'react';

const MensJeansCollection = () => {
  const images = [
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500&auto=format&fit=crop',
  ];

  // Infinite scroll logic (duplicating images)
  const allImages = [...images, ...images];

  return (
    <div className="mens-jeans-collection-container">
      <style jsx>{`
        .mens-jeans-collection-container {
          width: 100%;
          background-color: transparent;
        }

        .jeans-label-sticky {
          position: sticky;
          top: 0;
          z-index: 10;
          width: 100%;
          background-color: rgb(216, 27, 42);
          color: white;
          text-align: center;
          padding: 10px 0;
          font-weight: bold;
          text-transform: uppercase;
          font-size: 0.9rem;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        .slider-content-area {
          overflow: hidden;
          width: 100%;
          padding: 20px 0;
        }

        .slider-track {
          display: flex;
          width: max-content;
          animation: scroll-jeans 40s linear infinite;
          will-change: transform;
        }

        .slider-item {
          width: 20vw; /* Desktop: 5 images */
          flex-shrink: 0;
          padding: 0 10px;
          box-sizing: border-box;
        }

        .jeans-card {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .jeans-card:hover {
          transform: scale(1.05);
        }

        .jeans-card img {
          width: 100%;
          height: 350px;
          object-fit: cover;
          display: block;
        }

        .jeans-label {
          background-color: rgb(216, 27, 42);
          color: white;
          text-align: center;
          padding: 10px 0;
          font-weight: bold;
          text-transform: uppercase;
          font-size: 0.9rem;
        }

        @keyframes scroll-jeans {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Responsiveness */
        @media (max-width: 1200px) { .slider-item { width: 25vw; } }
        @media (max-width: 992px) { .slider-item { width: 33.33vw; } }
        @media (max-width: 768px) { .slider-item { width: 50vw; } }
        @media (max-width: 480px) { .slider-item { width: 100vw; } }
      `}</style>

      <div className="jeans-label-sticky">JEANS COLLECTION</div>

      <div className="slider-content-area">
        <div className="slider-track">
          {allImages.map((src, index) => (
            <div key={index} className="slider-item">
              <div className="jeans-card">
                <img
                  src={src}
                  alt={`Men's Jeans ${index + 1}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MensJeansCollection;
