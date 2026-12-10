import { createPortal } from "react-dom";
import React, { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import { useScrollLock, useEscapeKey } from "../hooks/useOverlay";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "app", label: "App" },
];

export default function AllProjects({ projects, onClose, onOpenProject }) {
  useScrollLock();
  useEscapeKey(onClose);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === "all" || p.project_type === filter) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.tech_stack.some((t) => t.toLowerCase().includes(q))),
    );
  }, [projects, filter, query]);

  return createPortal(
    <div className="all">
      <div className="all-h">
        <div className="w">
          <div className="row">
            <div>
              <div className="sn cv">all projects</div>
              <h2>Everything I've <span className="mk">shipped.</span></h2>
            </div>
            <button className="x" onClick={onClose} aria-label="Close">✕</button>
          </div>
          <div className="ctrl">
            <input
              type="text"
              placeholder="Search by name, stack, or keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search projects"
            />
            <div className="fl">
              {FILTERS.map((f) => (
                <button key={f.key} className={`chip ${filter === f.key ? "on" : ""}`} onClick={() => setFilter(f.key)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="w all-b">
        {filtered.length === 0 ? (
          <p className="empty cv">No projects match that search. 🔍</p>
        ) : (
          <div className="pj">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} reveal={false} onOpen={onOpenProject} />
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
