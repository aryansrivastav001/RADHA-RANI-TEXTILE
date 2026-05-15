'use client';
import React, { useEffect } from 'react';
import FeaturedProductSlider from '../components/slider/FeaturedProduct/page' // Import the new component

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1, // जब 10% एलिमेंट दिखे तब शुरू हो
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          // जितनी बार स्क्रॉल करें उतनी बार एनीमेशन के लिए क्लास हटाएं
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
    <div className="container-fluid p-0 position-relative text-center">
      {/* Hero Image */}
      <img src="/images/Rectangle 3.png" className="w-100" style={{ height: "auto", minHeight: "300px", objectFit: "cover" }} alt="Radha Rani Textile Banner"/>

      {/* Text Overlay */}
      <div className="position-absolute top-50 start-50 translate-middle w-100 px-3">
        <h3 className="fw-bold text-white mb-1 fade-in-up " style={{ fontSize: "calc(1.1rem + 1.2vw)" }}>
          RADHA RANI TEXTILE
        </h3>
        <h3 className="text-white mb-4 fade-in-up " style={{ fontSize: "calc(0.8rem + 0.3vw)" }}>
          Where Tradition Meets Quality & Trust
        </h3>

        {/* Side-by-Side Buttons */}
        <div className="d-flex justify-content-center gap-3">
          <button style={{
            height: '41px',
            width: '130px',
            backgroundColor: 'transparent',
            color: 'white',
            border: '3px solid rgb(216,27,42)',
            cursor: 'pointer',
            borderRadius: "4px",
            fontWeight: "bold",

          }}>
            SHOP NOW
          </button>
          <button  style={{
            height: '41px',
            width: '130px',
            backgroundColor: 'transparent',
            color: 'white',
            border: '3px solid rgb(216,27,42)',
            cursor: 'pointer',
            borderRadius: "4px",
            fontWeight: "bold",
          }}>
            VISIT NOW
          </button>
        </div>
      </div>
    </div>

    {/*about us*/}
    <div className="container mt-5">
      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 992px) {
          .about-text-column {
            padding-right: 80px !important;
          }
        }
        /* Custom styles for featured products section arrows */
        .right-arrow-with-circle {
          position: relative;
          display: inline-flex; /* To ensure pseudo-element positions correctly */
          align-items: center;
          justify-content: center;
        }
        .right-arrow-with-circle::before {
          content: '';
          position: absolute;
          width: 45px; /* Slightly larger than arrow font-size */
          height: 45px;
          background-color: yellow;
          border-radius: 50%;
          z-index: -1; /* Behind the arrow icon */
          opacity: 0.7;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        @media (max-width: 768px) {
          .right-arrow-with-circle::before { width: 35px; height: 35px; }
        }
      ` }} />
      <div className="row">
         <div className="col-lg-6 mt-lg-5 about-text-column">
            <h2 className="fade-in-up">Welcome To <span style={{color:"rgb(216,27,42)"}}>Radha Rani</span></h2>
            <p className="fade-in-up">
              your one-stop destination for high-quality fabrics and stylish textile
           collections. With years of experience in                               the textile industry, we are committed to delivering the finest
           materials along with excellent customer service. Whether you're looking for daily wear or special
            occasion outfits, we have something for everyone.</p>
         </div>
            <div className="col-lg-6">
              <img src="/images/66666.png" className="img-fluid"style={{width:"100%",height:"300px"}}/>
            </div>
      </div>
    </div>
       <div className="container-fluid mt-5 py-4 py-lg-5"style={{background:"rgb(39,41,132)"}}>
            <div className="container p-4" style={{ backgroundColor: "white" }}>
              {/* Featured Products heading with arrows */}
              <div className="d-flex justify-content-between align-items-center">
                <h3 className="mb-0 fade-in-up">Featured Products</h3>
                <div className="d-flex align-items-center">
                  <span style={{ cursor: 'pointer', fontSize: '2.5rem', marginRight: '10px' }}>&larr;</span> {/* Left arrow, increased size, added margin */}
                  <span className="right-arrow-with-circle" style={{ cursor: 'pointer', fontSize: '2.5rem' }}>&rarr;</span> {/* Right arrow with circle, increased size */}
                </div>
              </div>
              {/* Slider Component */}
              <FeaturedProductSlider/>
            </div>
       </div>
       <div className="container-fluid py-4"style={{ background:"rgb(39,41,132)"}}>
          <div className="container p-4 text-center"style={{backgroundColor:"white"}}>
              <h2 className="mt-3 fade-in-up">Our Highlights:</h2>
               <div className="row mt-4">
                  <div className="col-md-6 mt-5 mt-md-0">
                    <h5 className="fade-in-up">Premium Quality Fabrics</h5>
                      <hr className="fade-in-up" style={{ border: "none", borderTop: "3px solid blue", opacity: 1, width: "100%", margin: "10px auto" }} />
                     </div>
                   <div className="col-md-6 mt-5 mt-md-0"><h5 className="fade-in-up">Latest Fashion Trends</h5>
                      <hr className="fade-in-up" style={{ border: "none", borderTop: "3px solid blue", opacity: 1, width: "100%", margin: "10px auto" }} /></div>
                    <div className="col-md-6 mt-5 "><h5 className="fade-in-up">Affordable Pricing</h5>
                      <hr className="fade-in-up" style={{ border: "none", borderTop: "3px solid blue", opacity: 1, width: "100%", margin: "10px auto" }} /></div>
                     <div className="col-md-6 mt-5"><h5 className="fade-in-up">Trusted by Hundreds of Customers</h5>
                      <hr className="fade-in-up" style={{ border: "none", borderTop: "3px solid blue", opacity: 1, width: "100%", margin: "10px auto" }} /></div>
               </div>
          </div>
       </div>
       <div className="container-fluid py-4"style={{backgroundColor:"rgba(96,189,192,0.40)"}}>
          <div className="container mt-3">
             <h1 className="fade-in-up">Why Choose Us:</h1>
               <p className="fade-in-up">At Radha Rani Textile, we believe in delivering excellence with every fabric. Our products are crafted from premium quality threads, ensuring durability and comfort. We offer a wide range of collections for Ladies, Gents, Kids, and Special Editions — all at affordable prices. With years of trust and satisfaction from our customers, we continue to stand for reliability, sustainability, and customer-first service.</p>
               <p className="fade-in-up" style={{color:"red"}}>Radha Rani Textile, we don’t just sell fabrics — we build relationships. Our goal is to provide every
                customer with the best quality and a satisfying shopping experience they can trust.</p>
          </div>
       </div>
       <div className="container mt-4"><h3 className="fade-in-up">Behind The Fabric</h3>
        <div className="row mt-3">
           <div className="col-md-4">
             <div className="shadow-lg rounded overflow-hidden mb-4">
               <div style={{ height: "250px" }}>
                 <img src="/images/66666.png" className="w-100 h-100" style={{ objectFit: "cover" }} alt="Fabric Step 1" />
               </div>
               <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
                 <p className="mb-0 fw-bold fade-in-up">Traditional Craftsmanship</p>
               </div>
             </div>
           </div>
            <div className="col-md-4">
              <div className="shadow rounded overflow-hidden mb-4">
                <div style={{ height: "250px" }}>
                  <img src="/images/Rectangle 13.png" className="w-100 h-100" style={{ objectFit: "cover" }} alt="Fabric Step 2" />
                </div>
                <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
                  <p className="mb-0 fw-bold fade-in-up">Quality Inspection</p>
                </div>
              </div>
            </div>
             <div className="col-md-4">
               <div className="shadow rounded overflow-hidden mb-4">
                 <div style={{ height: "250px" }}>
                   <img src="/images/66666.png" className="w-100 h-100" style={{ objectFit: "cover" }} alt="Fabric Step 3" />
                 </div>
                 <div className="p-3 text-center text-white" style={{ backgroundColor: "rgb(216,27,42)" }}>
                   <p className="mb-0 fw-bold fade-in-up">Customer Satisfaction</p>
                 </div>
               </div>
             </div>
        </div>
       </div>
       <div className="container-fluid p-5 text-center mt-3"style={{backgroundColor:"rgba(96,189,192,0.40)"}}>
      <h2 className="fw-bold fade-in-up">Our Promise</h2>
       <div className="container mt-3 mt-md-4">
        <div className="row">
          <div className="col-md-4 mt-3"> <hr style={{ border: "none", borderTop: "3px solid rgb(216,27,42)", opacity: 1, width: "100%", margin: "10px auto" }} /></div>
           <div className="col-md-4 p-3"style={{backgroundColor:"rgb(216,27,42)"}}><h5 className="fade-in-up" style={{color:"white"}}>We Value Your Trust</h5></div>
            <div className="col-md-4 mt-md-3"> <hr style={{ border: "none", borderTop: "3px solid rgb(216,27,42)", opacity: 1, width: "100%", margin: "10px auto" }} /></div>
        </div>
       </div>
       </div>
    </>
  )
}
