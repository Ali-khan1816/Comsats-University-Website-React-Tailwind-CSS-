import M1 from "./assets/M1.jpg";
import M2 from "./assets/M2.jpg";
import M3 from "./assets/M3.png";
import Title from "./Components/Title";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Program from "./Components/Program";
import About from "./Components/About";
import Campus from "./Components/Campus";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {


  return (
    <>
    <Navbar/> 
    <Hero/>
    <Title id='program' subtitle="Our Programs" title="What we Offers"/>
    <Program/>
      <About/>
    <Title id="campus"  subtitle="GALLERY" title="Campus Photos"/>
   <Campus/>
    <Title id='testimonials' subtitle="TESTIMONAILS" title="What Student Says"/>
   <Testimonials/>
    <Title id='contact'  subtitle="CONTACT US" title="Get in Touch"/>
    <Contact/>
    <Footer/>  
    </>
  )
}

export default App
