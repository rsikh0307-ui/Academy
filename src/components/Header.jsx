import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {

  return (

    <div style={{
      background:"var(--primary)",
      color:"white",
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      padding:"10px 30px"
    }}>

      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

        <img src={logo} style={{height:"40px"}} />

        <h3>AL Mustafa Online Academy</h3>

      </div>

      <div style={{display:"flex",gap:"20px"}}>

        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/admission">Admission</Link>
        <Link to="/fees">Fees</Link>
        <Link to="/login">Login</Link>

      </div>

    </div>

  );

}