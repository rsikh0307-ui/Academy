import React from "react";
import Navbar from "./Navbar";
import "./PublicPages.css";

const FeeStructure = () => {
  return (
    <>
      <Navbar />

      <section className="public-page">
        <div className="container">
          <h1 className="page-title">Fee Structure</h1>

          <p className="page-text" style={{ textAlign: "center" }}>
            Affordable and flexible fee plans designed for students worldwide.
          </p>

          <div className="fee-table-wrapper">
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Classes / Week</th>
                  <th>Monthly Fee</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Quran Reading (Nazra)</td>
                  <td>3 Classes</td>
                  <td>$30</td>
                </tr>

                <tr>
                  <td>Quran with Tajweed</td>
                  <td>3 Classes</td>
                  <td>$40</td>
                </tr>

                <tr>
                  <td>Hifz-ul-Quran</td>
                  <td>5 Classes</td>
                  <td>$60</td>
                </tr>

                <tr>
                  <td>Islamic Studies</td>
                  <td>2 Classes</td>
                  <td>$25</td>
                </tr>

                <tr>
                  <td>Arabic Language</td>
                  <td>3 Classes</td>
                  <td>$35</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="page-text" style={{ marginTop: 20 }}>
            <strong>Note:</strong> Fees may vary depending on class timing,
            one-to-one sessions, or customized study plans.
          </p>
        </div>
      </section>
    </>
  );
};

export default FeeStructure;