import BodyContainer  from "../../components/BodyContainer/BodyContainer.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./About.css";



function About() {
    return (
        <div>
            <Navbar active="about" />
            <BodyContainer>
                <h1>About Us</h1>
            </BodyContainer>
            <Footer/>
        </div>
    );
}
export default About;
