import React from "react";
import data from "../data/experience.json";

export default function Experience() {
  return (
    <section className="sec" id="experience">
      <div className="sn cv">04 — journey</div>
      <h2>Work <span className="mk">Experience.</span></h2>
      <p className="sub">Where the skills above actually got tested.</p>
      <div className="tl">
        {data.experience.map((e, i) => (
          <div className="ev" key={i}>
            <span className="bd">{e.type.toUpperCase()}</span>
            <h3>{e.role}</h3>
            <div className="m">{e.org} · {e.duration}</div>
            <p>{e.description}</p>
            {e.tech?.length > 0 && (
              <div>
                {e.tech.map((t) => (
                  <span className="tg" key={t}>{t}</span>
                ))}
              </div>
            )}
            {e.link && (
              <a className="cta alt" style={{ marginTop: 10 }} href={e.link.url} target="_blank" rel="noreferrer">
                ↗ {e.link.label}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
