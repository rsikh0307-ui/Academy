import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./PublicPages.css";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Al Mustafa Online Academy</h1>
          <p>
            Authentic Islamic education from qualified teachers — accessible
            worldwide through secure online learning.
          </p>

          <Link to="/admission" className="hero-btn">
            Apply for Admission
          </Link>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="public-page">
        <div className="container">
          <h2 className="section-title">Why Choose Al Mustafa Online Academy?</h2>

          <ul className="bullet-list">
            <li>Qualified and experienced Islamic teachers</li>
            <li>Structured Quran & Islamic syllabus</li>
            <li>One-to-one and group online classes</li>
            <li>Flexible timings for international students</li>
            <li>Secure and private learning environment</li>
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;