import React, { useEffect, useRef, useState } from "react";
import { useFadeIn } from "../../utils/useFadeIn";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../images/logo.png";

// How far (px) you have to scroll in one direction before the navbar hides or
// comes back, so small trackpad wobbles don't make it flicker
const SCROLL_TOLERANCE = 8;

const Navbar = () => {
  const navbarRef = useRef(null);
  const menuButtonRef = useRef(null);
  // Phones only (Navbar.css): whether the links are dropped down from the
  // menu button. Wider screens always show them in a row.
  const [menuOpen, setMenuOpen] = useState(false);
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
        if (delta > 0) setMenuOpen(false);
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

  // While the menu is open, Esc or a tap anywhere outside it closes it
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current.focus();
    };
    const handlePointerDown = (event) => {
      if (!navbarRef.current.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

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
      <button
        type="button"
        className="Navbar-menu-button"
        ref={menuButtonRef}
        aria-expanded={menuOpen}
        aria-controls="navbar-links"
        aria-label="Menu"
        onClick={() => setMenuOpen((open) => !open)}
        data-fade
      >
        {/* Two bars that cross into an X while the menu is open */}
        <span className="Navbar-menu-icon" aria-hidden="true" />
      </button>
      {/* Choosing a link closes the menu */}
      <nav
        id="navbar-links"
        className={`Navbar-links${menuOpen ? " is-open" : ""}`}
        aria-label="Sections"
        onClick={(event) => {
          if (event.target.closest("a")) setMenuOpen(false);
        }}
      >
        <a href="/#work" data-fade>
          Work
        </a>
        <a href="https://ioav.blog" data-fade>
          Blog
        </a>
        <Link to="/now" data-fade>
          Now
        </Link>
        <a href="/#contact" data-fade>
          Contact
        </a>
        <a className="Bio-resume" href="/resume.pdf" data-fade>
          Resume
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
