import type { CSSProperties } from "react";
import { labels } from "@/content/labels";
import type { Project } from "@/content/types";
import { ProjectDetailsDialog } from "./project-details-dialog";
import { ProjectPreviewView } from "./project-preview";

type ProjectCardStyle = CSSProperties & { "--project-accent": string };

export function ProjectCard({
  project: p,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <article className={`card project${p.pinned ? " is-pinned" : ""}`} style={{ "--project-accent": p.accent } as ProjectCardStyle}>
      <div className="project-preview">
        <ProjectPreviewView preview={p.preview} />
        {p.pinned && (
          <span className="project-pin" title={labels.projects.pinnedTitle} aria-label={labels.projects.pinned}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 4.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3l2 2v2H6v-2l2-2v-3ZM12 11.5v10" />
            </svg>
          </span>
        )}
        <span className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="card-body">
        <div className="project-title-row">
          <h3>{p.title}</h3>
          <div className="project-badges">
            {p.badges.map((b, i) => (
              <span key={b} className={`badge${p.flagship && i === 0 ? " fill-badge" : ""}`}>
                {b}
              </span>
            ))}
          </div>
        </div>
        <p>{p.summary}</p>
        {p.facts && (
          <div className="facts">
            {p.facts.map((f) => (
              <div key={f.label}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        )}
        <ul className="project-tech" aria-label={`${p.title} technologies`}>
          {p.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <ProjectDetailsDialog project={p} />
      </div>
    </article>
  );
}
