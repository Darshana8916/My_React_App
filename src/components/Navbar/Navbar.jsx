import { FileUser, House, PhoneCall, HeartHandshake} from "lucide-react";
import { Link } from "react-router";
import "./Navbar.css";

function Navbar({ active }) {
  return (
    <div className="navbar">
    <Link to ="/" className={`menu-item  ${active == "home" ? "active-menu" : ""}`}>
      <House  className="menu-icon"/>
      Home
      </Link>{" "}

    <Link to="/about" className={`menu-item ${active == "about" ? "active-menu" : ""}`}>
    <FileUser  className="menu-icon" />
    About
    </Link> 
    <Link to="/contact" className={`menu-item ${active == "contact" ? "active-menu" : ""}`}>
    <PhoneCall className="menu-icon" />
    Contact
    </Link>
    <Link to="/our-services" className={`menu-item ${active == "our-services" ? "active-menu" : ""}`}>
    <HeartHandshake className="menu-icon" />
    Our Services
    </Link>


    </div>
  );
}

export default Navbar;
