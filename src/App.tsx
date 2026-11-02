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
import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import ProjectDetails from "./pages/ProjectDetails";
import ArticleDetails from "./pages/ArticleDetails";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const elementId = hash.replace("#", "");

      requestAnimationFrame(() => {
        document.getElementById(elementId)?.scrollIntoView({
          behavior: "smooth",
        });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <main>
      <Hero />
      <Introduction />
      <SelectedProjects />
      <Services />
      <Studio />
      <Journal />
      <Contact />
    </main>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

     <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/projects/:slug" element={<ProjectDetails />} />

        <Route path="/journal/:slug" element={<ArticleDetails />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}


export default App;
