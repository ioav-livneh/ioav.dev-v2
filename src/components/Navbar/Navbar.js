import React, { useEffect, useRef } from "react";
import { useFadeIn } from "../../utils/useFadeIn";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../images/logo.png";

// How far (px) you have to scroll in one direction before the navbar hides or
// comes back, so small trackpad wobbles don't make it flicker
const SCROLL_TOLERANCE = 8;

const Navbar = () => {
  const navbarRef = useRef(null);
  useFadeIn(navbarRef, "navbar");

  // Hides the navbar while you scroll down and brings it back as soon as you
  // scroll up (and always at the top of the page). Toggles a class straight
  // on the element, so scrolling doesn't re-render anything.
  useEffect(() => {
    const navbar = navbarRef.current;
    let lastY = window.scrollY;
    let frame = null;

    const update = () => {
      frame = null;
      const y = window.scrollY;
      const delta = y - lastY;
      if (y <= navbar.offsetHeight) {
        navbar.classList.remove("is-hidden");
        lastY = y;
      } else if (Math.abs(delta) >= SCROLL_TOLERANCE) {
        navbar.classList.toggle("is-hidden", delta > 0);
        lastY = y;
      }
    };
    const handleScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="Navbar" ref={navbarRef}>
      <a
        className="Navbar-logo"
        href="/#top"
        aria-label="ioav.dev home"
        data-fade
      >
        {/* The link's aria-label names it, so the image itself is decorative */}
        <img
          className="Navbar-logo-img"
          src={logo}
          alt=""
          width="34"
          height="34"
        />
      </a>
      <nav className="Navbar-links" aria-label="Sections">
        <Link to="/now" data-fade>
          Now
        </Link>
        <a href="/#work" data-fade>
          Work
        </a>
        <a href="https://ioav.blog" data-fade>
          Blog
        </a>
        <a className="Bio-resume" href="/resume.pdf" data-fade>
          Resume
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
