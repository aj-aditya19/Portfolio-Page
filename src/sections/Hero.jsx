import React from "react";
import Odometer from "../components/Odometer";
import profile from "../data/profile.json";

export default function Hero() {
  const github = profile.socials.find((s) => s.name === "GitHub")?.url;
  const first = profile.name.split(" ")[0];

  return (
    <div className="hero" id="hero">
      <div>
        <div className="hi cv">hello, world!, I'm {first}</div>
        <h1>
          I build things that{" "}
          <span className="wr">
            <span className="mk">actually worthy.</span>
            <svg
              viewBox="0 0 300 22"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="sc"
                pathLength="1"
                d="M4 12Q70 0 130 12T230 10 296 6"
              />
            </svg>
          </span>
        </h1>
        <p className="lead">
          {profile.tagline}. I'm {first} — a {profile.title.toLowerCase()} based
          in {profile.location.split(",")[0]}.
        </p>
        <div className="btns">
          <a className="cta" href="#projects">
            View Projects →
          </a>
          <a
            className="cta alt"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
              alt="Resume"
              width="20"
              height="20"
            />
            Resume
          </a>
          <a
            className="cta alt"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
              alt="GitHub"
              width="20"
              height="20"
            />
            GitHub
          </a>
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <Odometer value={s.value} suffix={s.suffix} />
              <div className="lb">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "relative", padding: "20px 0" }}>
        <div className="pol">
          <div className="ph">
            <img src={profile.profileImage} alt={profile.name} />
          </div>
          <div className="cap cv">
            {first} · {profile.location.split(",")[0]}
          </div>
        </div>
        <span
          className="tag"
          style={{ left: "2%", top: 40, background: "#8EC5FF" }}
        >
          React
        </span>
        <span
          className="tag"
          style={{
            right: 0,
            top: 110,
            animationDelay: "-1s",
            background: "var(--hl)",
          }}
        >
          Flutter
        </span>
        <span
          className="tag"
          style={{
            left: "6%",
            bottom: 90,
            animationDelay: "-2s",
            background: "var(--mint)",
          }}
        >
          Node.js
        </span>
      </div>
    </div>
  );
}
