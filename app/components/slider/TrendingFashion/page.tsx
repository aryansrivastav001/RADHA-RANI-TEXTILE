'use client';

import React from 'react';

const TrendingFashion = () => {
  const images = [
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&auto=format&fit=crop', // Boys Fashion
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop', // Ladies Jeans
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop', // Saree // Boys Fashion
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&auto=format&fit=crop', // Saree
  ];

  // Infinite scroll logic
  const allImages = [...images, ...images];

  return (
    <div className="trending-fashion-container">
      <style jsx>{`
        .trending-fashion-container {
          width: 100%;
          background-color: transparent;
        }

        .trending-label-sticky {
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
          animation: scroll-trending 45s linear infinite;
          will-change: transform;
        }

        .slider-item {
          width: 250px;
          flex-shrink: 0;
          padding: 0 10px;
          box-sizing: border-box;
        }

        .trending-card {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .trending-card:hover {
          transform: scale(1.05);
        }

        .trending-card img {
          width: 100%;
          height: 350px;
          object-fit: cover;
          display: block;
        }

        @keyframes scroll-trending {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          .slider-item { width: 200px; }
          .trending-card img { height: 280px; }
        }
      `}</style>

      <div className="slider-content-area">
        <div className="slider-track">
          {allImages.map((src, index) => (
            <div key={index} className="slider-item">
              <div className="trending-card">
                <img
                  src={src}
                  alt={`Trending Fashion ${index + 1}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingFashion;
