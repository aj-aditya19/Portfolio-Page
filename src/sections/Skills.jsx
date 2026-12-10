import React from "react";
import Sticker from "../components/Sticker";
import { color } from "../utils";
import skills from "../data/skills.json";

export default function Skills() {
  const groups = [
    ...skills.groups.map((g) => ({
      title: g.title,
      items: g.items.map((i) => i.name),
    })),
    { title: "Tools", items: skills.tools },
  ];
  let n = 0;

  return (
    <section className="sec" id="skills">
      <div className="sn cv">02 — tech stack</div>
      <h2>
        The <span className="mk">stack</span> behind the work.
      </h2>
      <p className="sub">Tools I actually work on, and understand.</p>
      {groups.map((g) => (
        <React.Fragment key={g.title}>
          <div className="grp">{g.title}</div>
          <div className="chips">
            {g.items.map((name) => (
              <Sticker key={name} bg={color(n++)}>
                {name}
              </Sticker>
            ))}
          </div>
        </React.Fragment>
      ))}
      <div className="hint">
        Stickers can be grabbed &amp; thrown around — try it!
      </div>
    </section>
  );
}
