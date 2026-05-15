import React from 'react';
import Link from 'next/link';

export default function footer() {
  return (
    <footer className="mt-5" style={{ backgroundColor: "#1a1a1a", color: "white", paddingTop: "60px", paddingBottom: "20px" }}>
      <div className="container">
        <div className="row g-4">
          {/* About Section */}
          <div className="col-lg-4 col-md-6 fade-in-up">
            <h4 className="fw-bold mb-4" style={{ color: 'rgb(216,27,42)' }}>RADHA RANI TEXTILE</h4>
            <p style={{ color: "#b0b0b0", lineHeight: "1.8" }}>
              Lucknow's most trusted textile store. Bringing you the perfect blend of tradition and quality since 2012. Join us for premium fabrics and the latest fashion trends.
            </p>
            <div className="d-flex gap-3 mt-4">
              <i className="bi bi-facebook fs-5" style={{ cursor: "pointer", color: "rgb(216,27,42)" }}></i>
              <i className="bi bi-instagram fs-5" style={{ cursor: "pointer", color: "rgb(216,27,42)" }}></i>
              <i className="bi bi-whatsapp fs-5" style={{ cursor: "pointer", color: "rgb(216,27,42)" }}></i>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 fade-in-up">
            <h5 className="fw-bold mb-4" style={{ borderBottom: "2px solid rgb(216,27,42)", display: "inline-block", paddingBottom: "5px" }}>Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link href="/" className="text-decoration-none" style={{ color: "#b0b0b0" }}>Home</Link></li>
              <li className="mb-2"><Link href="/products" className="text-decoration-none" style={{ color: "#b0b0b0" }}>Collections</Link></li>
              <li className="mb-2"><Link href="/about" className="text-decoration-none" style={{ color: "#b0b0b0" }}>About Us</Link></li>
              <li className="mb-2"><Link href="/contact" className="text-decoration-none" style={{ color: "#b0b0b0" }}>Contact</Link></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-lg-3 col-md-6 fade-in-up">
            <h5 className="fw-bold mb-4" style={{ borderBottom: "2px solid rgb(216,27,42)", display: "inline-block", paddingBottom: "5px" }}>Contact Us</h5>
            <div style={{ color: "#b0b0b0" }}>
              <p className="mb-2"><i className="bi bi-geo-alt-fill me-2" style={{ color: "rgb(216,27,42)" }}></i> Hazratganj, Lucknow</p>
              <p className="mb-2"><i className="bi bi-telephone-fill me-2" style={{ color: "rgb(216,27,42)" }}></i> +91 79191915131</p>
              <p className="mb-2"><i className="bi bi-envelope-fill me-2" style={{ color: "rgb(216,27,42)" }}></i> aryansrivastav2121@gmail.com</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6 fade-in-up">
            <h5 className="fw-bold mb-4" style={{ borderBottom: "2px solid rgb(216,27,42)", display: "inline-block", paddingBottom: "5px" }}>Newsletter</h5>
            <p style={{ color: "#b0b0b0", fontSize: "0.9rem" }}>Subscribe to get the latest updates on our new collections and exclusive offers.</p>
            <div className="input-group">
              <input
                type="email"
                className="form-control bg-transparent text-white border-secondary"
                placeholder="Your Email"
                style={{ fontSize: "0.9rem" }}
              />
              <button className="btn btn-danger" style={{ backgroundColor: "rgb(216,27,42)", borderColor: "rgb(216,27,42)" }}>Go</button>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <hr className="mt-5 mb-4" style={{ backgroundColor: "#444", height: "1px", border: "none" }} />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0" style={{ fontSize: "0.85rem", color: "#888" }}>
              &copy; {new Date().getFullYear()} Radha Rani Textile. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0 fade-in-up" style={{ fontSize: "0.9rem", letterSpacing: "0.5px" }}>
              Design or Developer by <span className="fw-bold" style={{ color: "rgb(216,27,42)" }}>Aryan Srivastav</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
