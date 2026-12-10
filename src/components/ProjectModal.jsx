import { createPortal } from "react-dom";
import React from "react";
import { getPrimaryAction, triggerPrimaryAction } from "../hooks/useProjectAction";
import { useScrollLock, useEscapeKey } from "../hooks/useOverlay";

export default function ProjectModal({ project, onClose }) {
  useScrollLock();
  useEscapeKey(onClose);
  if (!project) return null;
  const action = getPrimaryAction(project);

  return createPortal(
    <div className="bk" onClick={onClose}>
      <div className="md" role="dialog" aria-modal="true" aria-label={project.name} onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>

        <div className="shot">
          <img src={project.cover_image} alt={project.name} />
        </div>

        <span className="pill">{project.project_type === "app" ? "📱 Mobile App" : "🌐 Web App"}</span>
        <h2>{project.name}</h2>
        <p className="tagline">{project.tagline}</p>

        <div className="meta">
          <div style={{ background: "var(--hl)" }}>Level<b>{project.level}</b></div>
          <div style={{ background: "var(--mint)" }}>Build time<b>{project.build_time}</b></div>
          <div style={{ background: "var(--pink)" }}>Status<b>{project.status}</b></div>
        </div>

        <p>{project.description}</p>

        <div>
          {project.tech_stack.map((t) => (
            <span className="tg" key={t}>{t}</span>
          ))}
        </div>

        {project.steps?.length > 0 && (
          <>
            <h4>How it was built</h4>
            <ol className="steps">
              {project.steps.map((s, i) => (
                <li key={i}>
                  <span className="n">{i + 1}</span>
                  <div>
                    <h5>{s.title}</h5>
                    <p>{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {project.documents?.length > 0 && (
          <>
            <h4>Documentation</h4>
            <div className="docs">
              {project.documents.map((d, i) => (
                <div className="doc" key={i}>
                  <b>📄 {d.label}</b>
                  {d.description}
                </div>
              ))}
            </div>
          </>
        )}

        <div className="mact">
          <button className="cta" disabled={action.type === "none"} onClick={() => triggerPrimaryAction(project)}>
            {action.type === "download" ? "⬇" : "↗"} {action.label}
          </button>
          {project.links.repo && (
            <a className="cta alt" href={project.links.repo} target="_blank" rel="noreferrer">🐙 Source</a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
