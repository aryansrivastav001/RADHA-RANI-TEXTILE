'use client';
import React, { useEffect } from 'react'

export default function about() {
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
    <div className="container-fluid text-center p-5"style={{backgroundColor:"rgb(229,229,229)"}}>
   <h1 className="fade-in-up">Crafting Quality Since 2012</h1>
    </div>
    <div className="container-fluid py-4"style={{backgroundColor:"rgb(39,41,132)"}}>
      <div className="container py-4"style={{backgroundColor:"white"}}>
       <div className="text-center"><h2 className="fade-in-up">Meet Our Founder</h2></div>
         <div className="row mt-4">
           <div className="col-lg-4"><img src="images/director.jpeg"className="img-fluid"style={{width:"100%", maxHeight:"500px", height: "auto", objectFit: "cover",borderRadius:"20px"}}/></div>
              <div className="col-lg-8 mt-lg-4">
                 <h4 className="fw-bold mt-3 fade-in-up">Rajesh Agaarwal</h4>
                 <p className="fade-in-up">Our journey began as a small textile store, and today we are proud to be recognized as one of Lucknow’s most trusted destinations for quality fabrics. From the very beginning, our mission has been to provide customers with the finest materials and honest service. We believe every customer is part of our family, and their satisfaction remains our greatest achievement.
                   </p>
              </div>
         </div>
      </div>
    </div>
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <div className="shadow-lg rounded overflow-hidden mb-4">
            <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
              <h5 className="mb-0 fw-bold fade-in-up">Our Vision</h5>
            </div>
            <div className="p-3 bg-white">
              <p className="mb-0 fade-in-up">To be the leading textile provider, known for our innovative designs and sustainable practices.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="shadow-lg rounded overflow-hidden mb-4">
            <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
              <h5 className="mb-0 fw-bold fade-in-up">Our Mission</h5>
            </div>
            <div className="p-3 bg-white">
              <p className="mb-0 fade-in-up">To deliver exceptional quality fabrics and customer service, enriching lives through textile.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="container-fluid mt-5 shadow-lg p-4">
    <div className="container">
      <div className="text-center"><h3 className="fade-in-up">Our Value</h3></div>
        <div className="row mt-4">
          <div className="col-md-3 mb-4">
            <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
              <h5 className="mb-0 fw-bold fade-in-up">1. Quality</h5>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
              <h5 className="mb-0 fw-bold fade-in-up">2. Trust</h5>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
              <h5 className="mb-0 fw-bold fade-in-up">3. Transparency</h5>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
              <h5 className="mb-0 fw-bold fade-in-up">4. Commitment</h5>
            </div>
          </div>
        </div>
       </div>
       </div>
    </>
  )
}
