import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./views/Home/Home.css";
import "./views/About/About.css";
import "./views/Contact/Contact.css";
import Home from "./views/Home/Home.jsx";
import About from "./views/About/About.jsx";
import Contact from "./views/Contact/Contact.jsx";
import OurService from "./views/Service/OurService.jsx";
import NotFound from "./views/NotFound/NotFound.jsx";



const root =createRoot(document.getElementById("root"));
root.render(

  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route path="/our-service" element={<OurService />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);







