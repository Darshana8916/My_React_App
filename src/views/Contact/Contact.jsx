import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import "./Contact.css";
import BodyContainer  from "../../components/BodyContainer/BodyContainer.jsx";



function Contact() {
  return (
    <div> 
      <Navbar active="contact" />
      <BodyContainer>
      <h1>Contact Us</h1>

      </BodyContainer>
      <Footer/>

    </div>
  );
}
export default Contact;
