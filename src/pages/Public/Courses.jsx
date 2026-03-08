import React from "react";
import Navbar from "./Navbar";
import "./PublicPages.css";

const Courses = () => {
  return (
    <>
      <Navbar />

      <section className="public-page">
        <div className="container">
          <h1 className="page-title">Our Courses</h1>

          <div className="course-grid">
            <div className="course-card">
              <h3>Quran Reading (Nazra)</h3>
              <p>
                Learn correct Quran recitation with proper pronunciation
                (Makharij) under qualified teachers.
              </p>
            </div>

            <div className="course-card">
              <h3>Quran with Tajweed</h3>
              <p>
                Detailed Tajweed rules with practical implementation for
                beautiful and correct recitation.
              </p>
            </div>

            <div className="course-card">
              <h3>Hifz-ul-Quran</h3>
              <p>
                Structured memorization program with regular revision and
                progress tracking.
              </p>
            </div>

            <div className="course-card">
              <h3>Islamic Studies</h3>
              <p>
                Learn basic Islamic beliefs, manners, duas, and daily life
                guidance.
              </p>
            </div>

            <div className="course-card">
              <h3>Arabic Language</h3>
              <p>
                Understand Quranic Arabic with grammar basics and vocabulary
                building.
              </p>
            </div>

            <div className="course-card">
              <h3>Fiqh & Aqeedah</h3>
              <p>
                Learn essential Islamic rulings and correct beliefs according to
                Quran & Sunnah.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Courses;