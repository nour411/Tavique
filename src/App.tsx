import "./index.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./sections/Hero";
import Introduction from "./sections/Introduction";
import SelectedProjects from "./sections/SelectedProjects";
import Services from "./sections/Services";
import Studio from "./sections/Studio";
import Journal from "./sections/Journal";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Introduction />
        <SelectedProjects />
        <Services />
        <Studio />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
