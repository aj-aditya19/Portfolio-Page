import React from "react";
import data from "../data/experience.json";

export default function Education() {
  return (
    <section className="sec" id="education">
      <div className="sn cv">05 — learning</div>
      <h2>My <span className="mk">Education.</span></h2>
      <p className="sub">Academic foundation and coursework.</p>
      <div className="tl">
        {data.education.map((e, i) => (
          <div className="ev" key={i}>
            {e.score && <span className="bd">{e.score}</span>}
            <h3>{e.degree}</h3>
            <div className="m">{e.institution} · {e.duration}</div>
            {e.coursework?.length > 0 && (
              <p style={{ margin: "8px 0" }}>
                {e.coursework.map((c) => (
                  <span className="cw" key={c}>{c}</span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
