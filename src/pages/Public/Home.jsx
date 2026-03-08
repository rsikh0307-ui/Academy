import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { getLiveStats } from "../../api/stats";
import { getTestimonials } from "../../api/testimonials";
import "./PublicPages.css";

/* COUNTER ANIMATION */

const animateCount = (end, setter) => {

  let start = 0;

  const step = () => {

    start += Math.ceil(end / 40) || 1;

    if (start < end) {
      setter(start);
      requestAnimationFrame(step);
    } else {
      setter(end);
    }

  };

  step();
};

export default function Home() {

  const [stats,setStats]=useState({
    students:0,
    teachers:0,
    countries:0,
    visitors:0
  });

  const [testimonials,setTestimonials]=useState([]);

  useEffect(()=>{

    /* LIVE STATS */

    getLiveStats().then(data=>{

      animateCount(data.students || 0,(v)=>
        setStats(s=>({...s,students:v}))
      );

      animateCount(data.teachers || 0,(v)=>
        setStats(s=>({...s,teachers:v}))
      );

      animateCount(data.countries || 0,(v)=>
        setStats(s=>({...s,countries:v}))
      );

      animateCount(data.visitors || 0,(v)=>
        setStats(s=>({...s,visitors:v}))
      );

    });

    /* TESTIMONIALS */

    getTestimonials().then(data=>setTestimonials(data));

  },[]);


  return(
    <>
      <Navbar/>

      {/* ================= ULTRA HERO ================= */}

      <section className="ultra-hero">

        <div className="ultra-left">

          <h1>
            Learn Quran Online With
            <span> AL Mustafa Academy</span>
          </h1>

          <p>
            Trusted Islamic education platform with certified teachers,
            structured courses and flexible online classes worldwide.
          </p>

          <div className="hero-btns">

            <Link to="/admission" className="primary-btn">
              Apply Now
            </Link>

            <Link to="/courses" className="secondary-btn">
              View Courses
            </Link>

          </div>

        </div>

        <div className="ultra-card">

          <h3>Why Choose Us?</h3>

          <ul>
            <li>✔ Qualified Islamic Teachers</li>
            <li>✔ One-to-One Classes</li>
            <li>✔ Flexible Timings</li>
            <li>✔ Structured Curriculum</li>
          </ul>

        </div>

      </section>


      {/* ================= STATS ================= */}

      <section className="stats fadeUp">

        <div className="stat">
          <h2>{stats.students}+</h2>
          <p>Students</p>
        </div>

        <div className="stat">
          <h2>{stats.teachers}+</h2>
          <p>Teachers</p>
        </div>

        <div className="stat">
          <h2>{stats.countries}+</h2>
          <p>Countries</p>
        </div>

        <div className="stat">
          <h2>{stats.visitors}+</h2>
          <p>Visitors</p>
        </div>

      </section>


      {/* ================= TESTIMONIAL ================= */}

      {testimonials.length>0 && (

        <section className="testimonial fadeUp">

          <p>"{testimonials[0].message}"</p>

          <strong>{testimonials[0].name}</strong>

        </section>

      )}


      {/* ================= CTA ================= */}

      <section className="cta fadeUp">

        <h2>Start Your Islamic Learning Journey Today</h2>

        <Link to="/admission" className="primary-btn">
          Get Started
        </Link>

      </section>

      <Footer/>
    </>
  );
}