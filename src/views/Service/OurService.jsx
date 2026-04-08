import "./OurService.css";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import BodyContainer  from "../../components/BodyContainer/BodyContainer.jsx";

function Service() {
    return (
    <div>
        <Navbar active="our-services"/>
        <BodyContainer>
            
    <h1>Our Service</h1>
    </BodyContainer>

    <Footer/>
    </div>
    );
}

export default Service;

