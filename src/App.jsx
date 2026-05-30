import Navbar from "./components/navbar";
import Experience from "./sections/Experience";
import FeaturedCards from "./sections/FeaturedCards";
import Hero from "./sections/Hero";
import ShowCase from "./sections/ShowCase";
import TechStack from "./sections/TechStack";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ShowCase />
      <FeaturedCards />
      <Experience />
      <TechStack />
      <Footer />
    </>
  );
}

export default App;
