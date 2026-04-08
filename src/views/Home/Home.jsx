import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import BodyContainer  from "../../components/BodyContainer/BodyContainer.jsx";
import "./Home.css";



function Home() {
    return (
        <div>
            <Navbar active="home" />
            <BodyContainer>
                <h1>Home</h1>
            </BodyContainer>
      
   <Footer/>
        </div>
    );
}
   export default Home;
   