'use client';
import React, { useEffect } from 'react'

export default function location() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.fade-in-up');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <div className="container mt-5">
      <h3 className="fade-in-up">Location</h3>
      <p className="fade-in-up">Radha Rani Textile conveniently located in the heart of Lucknow, offers easy accessibility for all our customers. Situated near the bustling Hazratganj market, our store is surrounded by well-connected roads, public transport, and nearby landmarks that make reaching us simple and hassle-free. Whether you’re coming from within the city or traveling from outside, our central location ensures you can explore our wide range of fabrics and collections without difficulty. With ample parking space and a welcoming environment, visiting Radha Rani Textile is always a comfortable experience.</p>
    </div>

    <div className="container-fluid mt-5 p-0">
      <h3 className="text-center mb-4 fade-in-up">Find Us on Map</h3>
      <div className="map-responsive">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113998.50000000001!2d80.85000000000001!3d26.84669375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd99137b0f41%3A0x42915597950282f2!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1678901234567!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
    </>
  )
}
