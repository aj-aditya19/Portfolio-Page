import React from "react";
import profile from "../data/profile.json";

const FOCUS = [
  {
    label: "Web",
    detail: "React, full-stack apps",
    bg: "var(--pink)",
    r: "-4deg",
  },
  {
    label: "Mobile",
    detail: "Flutter, cross-platform",
    bg: "var(--sky)",
    r: "3deg",
  },
  {
    label: "Backend",
    detail: "Node.js, real-time systems",
    bg: "var(--mint)",
    r: "2deg",
  },
  {
    label: "ML",
    detail: "Currently exploring",
    bg: "var(--hl)",
    r: "-3deg",
  },
];

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="sn cv">01 — about</div>
      <h2>
        Code that survives <span className="mk">real users.</span>
      </h2>
      <div className="about">
        <div>
          {profile.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="notes">
          {FOCUS.map((f, i) => (
            <div
              className="st rv"
              key={f.label}
              style={{ background: f.bg, "--r": f.r, "--i": i }}
            >
              <b>{f.label}</b>
              {f.detail}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
