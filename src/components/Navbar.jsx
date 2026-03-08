import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT LOGO */}
      <div className="logo">
        <img src={logo} alt="Al Mustafa Academy" />
      </div>

      {/* CENTER LINKS */}
      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/admission">Registration</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li><Link to="/privacy">Privacy</Link></li>
      </ul>

      {/* RIGHT BUTTON */}
      <div className="nav-right">
        <Link to="/login" className="login-btn">
          Student Login
        </Link>
      </div>

    </nav>
  );
}