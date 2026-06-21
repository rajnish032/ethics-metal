import Footer from "../Components/Footer";
import About from "../Components/LandingPage/About.jsx";
import Contact from "./Contact.jsx";
import Features from "../Components/LandingPage/Features.jsx";
import Hero from "../Components/LandingPage/Hero.jsx"
import Products from "../Components/LandingPage/Products.jsx";
import Navbar from "../Components/Navbar";


const Home = () => {
  return (
    <div>
      <main>
        <Hero />
        <About />
        <Products />
        
        <Features />
        
      </main>
    </div>
  );
};

export default Home;
