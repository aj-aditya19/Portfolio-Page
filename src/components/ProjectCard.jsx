import React from "react";
import {
  getPrimaryAction,
  triggerPrimaryAction,
} from "../hooks/useProjectAction";

const TILTS = [-2, 1.5, -1];

export default function ProjectCard({
  project,
  onOpen,
  index = 0,
  reveal = true,
}) {
  const action = getPrimaryAction(project);
  const rot = TILTS[index % TILTS.length];

  function tilt(e) {
    if (
      e.pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    c.style.transform = `rotateY(${(x - 0.5) * 16}deg) rotateX(${(0.5 - y) * 16}deg) scale(1.04)`;
  }

  return (
    <div
      className={`pc ${reveal ? "rv" : ""}`}
      style={{
        "--r": `${rot}deg`,
        "--i": reveal ? index % 3 : 0,
        transform: reveal ? undefined : `rotate(${rot}deg)`,
      }}
      onPointerMove={tilt}
      onPointerLeave={(e) =>
        (e.currentTarget.style.transform = reveal ? "" : `rotate(${rot}deg)`)
      }
      onClick={() => onOpen(project)}
    >
      <div className="stamp">{project.level}</div>
      <div className="pp">
        <img src={project.cover_image} alt={project.name} loading="lazy" />
        <span className="kind">
          {project.project_type === "app" ? "📱 App" : "🌐 Web"}
        </span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.tagline}</p>
      <div className="tgs">
        {project.tech_stack.slice(0, 4).map((t) => (
          <span className="tg" key={t}>
            {t}
          </span>
        ))}
        {project.tech_stack.length > 4 && (
          <span className="tg">+{project.tech_stack.length - 4}</span>
        )}
      </div>
      <div className="vl">
        <button
          className="lnk"
          disabled={action.type === "none"}
          onClick={(e) => {
            e.stopPropagation();
            triggerPrimaryAction(project);
          }}
        >
          {action.type === "download" ? "⬇" : "↗"} {action.label}
        </button>
        <button
          className="lnk"
          style={{ textDecoration: "none", opacity: 0.7 }}
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project);
          }}
        >
          Details
        </button>
      </div>
    </div>
  );
}
