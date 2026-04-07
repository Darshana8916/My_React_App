import "./Navbar.css";
import {Link} from "react-router";


function Navbar() {
  return (
    <div>
    <Link to ="">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/our-services">Our Services</Link>


    </div>
  );
}

export default Navbar;
