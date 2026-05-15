'use client';
import React, { useEffect } from 'react'
import WomenCollection from '../components/slider/WomenCollection/page'
import MenshirtCollection from "../components/slider/MensCollection/shirt/page"
import Jeans from"../components/slider/MensCollection/Jeans/page"
import TrendingFashion from "../components/slider/TrendingFashion/page"

export default function product() {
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
    <div className="container-fluid p-3 p-lg-5 text-center"style={{backgroundColor:"rgb(217,217,217)"}}>
      <h1 className="fade-in-up">Explore Our Collections</h1>
    </div>
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mt-3">
        <h3 className="mb-0 fade-in-up">Women Collection</h3>
        <div className="d-flex align-items-center">
          <span style={{ cursor: 'pointer', fontSize: '2rem', marginRight: '10px' }}>&larr;</span>
          <span style={{ cursor: 'pointer', fontSize: '2rem' }}>&rarr;</span>
        </div>
      </div>
    </div>
    <div><WomenCollection/></div> {/* Slider component, excluded */}
    <div className="container">
      <h3 className="py-3 fade-in-up">Men's Collection</h3>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <MenshirtCollection/>
          </div>
           <div className="col-lg-6"><Jeans/></div>
        </div>
      </div>
      <div className="container-fluid p-0 mt-3">
        <img src="/images/dubbblemg.jpg"className="img-fluid"style={{width:"100%",height:"auto"}}/>
      </div>

      <div className="container">
        <h3 className="mt-3 fade-in-up">Trending Fashion</h3>
        <TrendingFashion/>
      </div>
    </>
  )
}
