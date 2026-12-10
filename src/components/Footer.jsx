import React from "react";
import profile from "../data/profile.json";

export default function Footer() {
  return (
    <footer className="ft">
      <span>
        {new Date().getFullYear()} {profile.name}. Built with React &amp; lots
        of ☕
      </span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
