'use client';

import React from 'react'

const WomenCollection = () => {
  const images = [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=500&auto=format&fit=crop',
  ];

  // Infinite scroll के लिए इमेजेस को डुप्लीकेट किया
  const allImages = [...images, ...images];

  return (
    <div className="women-slider-wrapper">
      <style jsx>{`
        .women-slider-wrapper {
          overflow: hidden;
          width: 100%;
          padding: 20px 0;
          background-color: transparent;
        }

        .slider-track {
          display: flex;
          width: max-content; /* सभी इमेजेस को एक लाइन में रखने के लिए */
          animation: scroll-infinite 40s linear infinite;
          will-change: transform;
        }

        .slider-item {
          /* डेस्कटॉप पर 5 फोटो दिखाने के लिए: 100vw / 5 = 20vw */
          width: 20vw;
          flex-shrink: 0;
          padding: 0 12px;
          box-sizing: border-box;
        }

        .slider-item img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .slider-item img:hover {
          transform: scale(1.03);
        }

        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } /* बिल्कुल आधा (10 फोटो) खिसकने पर रीसेट */
        }

        /* Responsive adjustments */
        @media (max-width: 1200px) {
          .slider-item { width: 25vw; } /* 4 फोटो */
        }

        @media (max-width: 992px) {
          .slider-item { width: 33.33vw; } /* 3 फोटो */
        }

        @media (max-width: 768px) {
          .slider-item { width: 50vw; } /* 2 फोटो */
        }

        @media (max-width: 480px) {
          .slider-item { width: 100vw; } /* 1 फोटो */
        }
      `}</style>
      <div className="slider-track">
        {allImages.map((src, index) => (
          <div key={index} className="slider-item">
            <img src={src} alt={`Women Collection ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WomenCollection;
