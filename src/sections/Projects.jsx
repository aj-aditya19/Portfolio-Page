import React, { useState } from "react";
import projectsData from "../data/projects.json";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import AllProjects from "../components/AllProjects";

export default function Projects() {
  const [active, setActive] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const featured = projectsData.filter((p) => p.featured);

  return (
    <section className="sec" id="projects">
      <div className="sn cv">03 — projects</div>
      <h2>
        Selected <span className="mk">work.</span>
      </h2>
      <p className="sub">
        A handful of complete builds — full stack, full ownership, shipped end
        to end.
      </p>

      <div className="pj">
        {featured.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={setActive} />
        ))}
      </div>

      <div className="view-all">
        <button className="cta" onClick={() => setShowAll(true)}>
          View All Listed Projects
        </button>
      </div>

      {showAll && (
        <AllProjects
          projects={projectsData}
          onClose={() => setShowAll(false)}
          onOpenProject={setActive}
        />
      )}
      {active && (
        <ProjectModal project={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
