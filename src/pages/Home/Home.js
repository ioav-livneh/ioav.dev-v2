import React, { useEffect } from "react";
import Bio from "../../components/Bio/Bio";
import FeaturedProjects from "../../components/FeaturedProjects/FeaturedProjects";
import PrinciplesList from "../../components/PrinciplesList/PrinciplesList";
import ContactSection from "../../components/ContactSection/ContactSection";
import "./Home.css";

const Home = () => {
  // Arriving from another page on a link to a section ("/#contact", say): the
  // browser looked for it before React had drawn the page, so go there now
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="Home">
      <Bio />
      <FeaturedProjects />
      <PrinciplesList />
      <ContactSection />
    </div>
  );
};

export default Home;
