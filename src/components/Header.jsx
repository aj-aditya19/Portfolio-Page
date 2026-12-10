import React, { useState } from "react";
import profile from "../data/profile.json";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="w">
        <a className="logo cv" href="#top">
          <img
            src="../images/AJ_logo_square.png"
            alt="logo"
            width="50"
            height="50"
          />
          {profile.name.split(" ")[0]}
        </a>
        <div className="links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <div className="nav-r">
          <a className="cta" href="#contact">
            Let's talk!
          </a>
          <button
            className="burger"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            Let's talk!
          </a>
        </div>
      )}
    </nav>
  );
}
