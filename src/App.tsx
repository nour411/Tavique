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
        <Route
          path="*"
          element={
            <main className="flex min-h-[70vh] items-center justify-center">
              <h1 className="font-display text-4xl text-(--foreground)">
                Page not found.
              </h1>
            </main>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}


export default App;
