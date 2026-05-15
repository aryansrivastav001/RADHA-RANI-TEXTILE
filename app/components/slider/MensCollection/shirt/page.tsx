'use client';

import React from 'react';

const MensShirtCollection = () => {
  const images = [
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1563630423918-b58f07336ac9?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop',
  ];

  // Infinite scroll logic
  const allImages = [...images, ...images];

  return (
    <div className="mens-shirt-collection-container">
      <style jsx>{`
        .mens-shirt-collection-container {
          width: 100%;
          background-color: transparent;
        }

        .shirt-label-sticky {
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
          width: max-content; /* सभी इमेजेस को एक लाइन में रखने के लिए */
          animation: scroll-mens-shirts 50s linear infinite; /* Slightly different speed */
          will-change: transform;
        }

        .slider-item {
          /* डेस्कटॉप पर 4.5 फोटो दिखाने के लिए: 100vw / 4.5 = ~22.22vw */
          width: 22.22vw;
          flex-shrink: 0;
          padding: 0 8px; /* Slightly less padding for overlap effect */
          box-sizing: border-box;
          position: relative; /* For potential future effects */
        }

        .slider-item img {
          width: 100%;
          height: 350px; /* Slightly different height */
          object-fit: cover;
          border-radius: 8px; /* Slightly less rounded corners */
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15); /* More prominent shadow */
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .slider-item img:hover {
          transform: translateY(-5px) scale(1.02); /* Lift and slightly scale on hover */
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        @keyframes scroll-mens-shirts {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } /* 8 फोटो मूव होने के बाद रीसेट */
        }

        /* Responsive adjustments */
        @media (max-width: 1200px) {
          .slider-item { width: 33.33vw; } /* 3 फोटो */
        }

        @media (max-width: 992px) {
          .slider-item { width: 50vw; } /* 2 फोटो */
        }

        @media (max-width: 768px) {
          .slider-item { width: 75vw; } /* 1.33 फोटो */
        }

        @media (max-width: 480px) {
          .slider-item { width: 100vw; } /* 1 फोटो */
        }
      `}</style>

      <div className="shirt-label-sticky">SHIRT COLLECTION</div>

      <div className="slider-content-area">
        <div className="slider-track">
          {allImages.map((src, index) => (
            <div key={index} className="slider-item">
              <div className="shirt-card">
                <img src={src} alt={`Men's Shirt Collection ${index + 1}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MensShirtCollection;