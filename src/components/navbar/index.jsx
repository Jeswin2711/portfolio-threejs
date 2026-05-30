import React, { useEffect, useState } from "react";
import { navLinks } from "../../constants";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <a className="logo" href="#hero">
          Jeswin
        </a>
        <nav className="desktop">
          <ul className="flex space-x-8">
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="/Jeswin J.pdf"
          download="Jeswin J.pdf"
          className="contact-btn group"
        >
          <div className="inner">
            <span>Resume</span>
          </div>
        </a>
      </div>
    </header>
  );
};

export default Navbar;
