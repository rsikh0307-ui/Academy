import React from "react";
import Navbar from "./Navbar";
import "./PublicPages.css";

const Privacy = () => {
  return (
    <>
      <Navbar />

      <section className="public-page">
        <div className="container">
          <h1 className="page-title">Privacy Policy</h1>

          <p className="page-text">
            Al Mustafa Online Academy respects your privacy and is committed to
            protecting the personal information of students, parents, and
            visitors.
          </p>

          <h2 className="section-title">Information We Collect</h2>
          <p className="page-text">
            We may collect personal information such as name, email address,
            contact number, and educational details when you submit forms on our
            website.
          </p>

          <h2 className="section-title">How We Use Information</h2>
          <ul className="bullet-list">
            <li>To process admissions and inquiries</li>
            <li>To communicate important updates</li>
            <li>To improve our educational services</li>
            <li>To ensure student safety and quality learning</li>
          </ul>

          <h2 className="section-title">Data Protection</h2>
          <p className="page-text">
            We take appropriate security measures to protect your data against
            unauthorized access, alteration, or disclosure.
          </p>

          <h2 className="section-title">Third-Party Sharing</h2>
          <p className="page-text">
            We do not sell or share personal information with third parties,
            except when required by law or necessary to provide our services.
          </p>

          <h2 className="section-title">Consent</h2>
          <p className="page-text">
            By using our website, you consent to our privacy policy and agree to
            its terms.
          </p>

          <h2 className="section-title">Contact Us</h2>
          <p className="page-text">
            If you have any questions regarding this privacy policy, please
            contact us through our website.
          </p>
        </div>
      </section>
    </>
  );
};

export default Privacy;