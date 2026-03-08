import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./PublicPages.css";

export default function Home(){

  const [visitors,setVisitors]=useState(0);

  // demo visitor counter animation
  useEffect(()=>{

    let count=0;

    const interval=setInterval(()=>{

      count+=3;
      setVisitors(count);

      if(count>=450) clearInterval(interval);

    },20);

  },[]);


  return(
    <>
      <Navbar/>

      {/* ================= HERO SLIDER ================= */}

      <section className="hero-ultra">

        <h1>AL Mustafa Online Quran Academy</h1>

        <p>
          Professional Quran learning with certified teachers.
        </p>

        <Link to="/admission" className="primary-btn">
          Apply For Admission
        </Link>

      </section>


      {/* ================= LIVE STATS ================= */}

      <section className="stats-ultra">

        <div className="stat-card">
          <h2>800+</h2>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h2>35+</h2>
          <p>Teachers</p>
        </div>

        <div className="stat-card">
          <h2>{visitors}+</h2>
          <p>Visitors Online</p>
        </div>

      </section>


      {/* ================= COURSES ================= */}

      <section className="section">

        <h2>Our Courses</h2>

        <div className="grid">

          <div className="card">
            <h3>Quran Reading</h3>
            <p>Learn correct recitation.</p>
          </div>

          <div className="card">
            <h3>Tajweed</h3>
            <p>Advanced Tajweed rules.</p>
          </div>

          <div className="card">
            <h3>Hifz Program</h3>
            <p>Memorize Quran professionally.</p>
          </div>

        </div>

      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section className="vip-section">

        <h2>Why Choose AL Mustafa Academy</h2>

        <div className="grid">

          <div className="vip-card">Certified Islamic Teachers</div>
          <div className="vip-card">Flexible Timings</div>
          <div className="vip-card">Worldwide Students</div>
          <div className="vip-card">Secure Online System</div>

        </div>

      </section>


      {/* ================= ADMISSION CTA ================= */}

      <section className="cta-ultra">

        <h2>Start Your Islamic Learning Today</h2>

        <Link to="/admission" className="primary-btn">
          Apply Now
        </Link>

      </section>


      {/* ================= PRIVACY ================= */}

      <section className="privacy-section">

        <h3>Privacy Policy</h3>

        <p>
          We respect your privacy. Your personal data is safe and secure
          with AL Mustafa Online Academy.
        </p>

        <Link to="/privacy">Read Full Policy</Link>

      </section>

      <Footer/>

    </>
  );
}