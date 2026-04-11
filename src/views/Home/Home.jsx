import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import BodyContainer  from "../../components/BodyContainer/BodyContainer.jsx";
import "./Home.css";
import Img1 from "./../../assets/ice-cream-1.png";
import Img2 from "./../../assets/ice-cream-2.png";
import Img3 from "./../../assets/ice-cream-3.png";
import Img4 from "./../../assets/ice-cream-4.png";
import Img5 from "./../../assets/ice-cream-5.png";
import Img6 from "./../../assets/ice-cream-6.png";
import Img7 from "./../../assets/ice-cream-7.png";



const PRODUCTS = [
    {
        id:1,
        title : "Icecream Sandwich",
        price: 40,
        description :"A sweet treat made with ice cream and a soft, chewy cookie .",
          image: Img1,
    } ,
     {
        id:2,
        title : "Chocolate IceCream",
        price: 50,
        description :"A sweet treat made with ice cream and a soft, chewy cookie." ,
          image:Img2,
    } ,
     {
        id:3,
        title : "Icecream Sandwich",
        price: 40,
        description :"A sweet treat made with ice cream and a soft, chewy cookie." ,
          image: Img3,
    }  ,
    {
        id:4,
        title : "Icecream Sandwich",
        price: 40,
        description :"A sweet treat made with ice cream and a soft, chewy cookie." ,
          image: Img4,
    } ,
     {
        id:5,
        title : "Icecream Sandwich",
        price: 40,
        description :"A sweet treat made with ice cream and a soft, chewy cookie." ,
          image: Img5,
    } ,
     {
        id:6,
        title : "Icecream Sandwich",
        price: 40,
        description :"A sweet treat made with ice cream and a soft, chewy cookie." ,
          image: Img6,
    } ,

     {
        id:7,
        title : "Pistachio IceCream",
        price: 50,
        description :"A sweet treat made with ice cream and a soft, chewy cookie." ,
          image: Img7,
    } 

]




function Home() {
    return (
        <div>
            <Navbar active="home" />
            <BodyContainer>
                { PRODUCTS.map((product) => {
                        return (
                            <div className="product-container">
                            <img src={product.image} alt={product.title} />
                            <h1 className="product-title">{product.title}</h1>
                            <p className="product-price">Price: ${product.price}</p>
                            <p className="product-description">{product.description}</p>
                            </div>
                        );
                    })}
            </BodyContainer>
      
   <Footer/>
        </div>
    );
}
   export default Home;
   