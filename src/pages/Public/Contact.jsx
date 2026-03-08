import React from "react";
import Navbar from "./Navbar";
import "./PublicPages.css";

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="public-page">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>

          <p className="page-text" style={{ textAlign: "center" }}>
            Have questions? Feel free to reach out to us.
          </p>

          <form className="contact-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Your name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="your@email.com" />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" placeholder="Your message"></textarea>
            </div>

            <button className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;