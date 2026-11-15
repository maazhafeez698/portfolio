import { projects, upcomingProject } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";

export function ProjectsSection() {
  const orderedProjects = [...projects].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  return (
    <div className="project-list">
      <div className="project-cards">
        {orderedProjects.map((p, index) => (
          <ProjectCard key={p.slug} project={p} index={index} total={orderedProjects.length} />
        ))}
      </div>
      {upcomingProject && (
        <div className="project-ghost">
          <span className="ghost-mark" aria-hidden="true">
            +
          </span>
          <div>
            <strong>{upcomingProject.title}</strong>
            <p>{upcomingProject.text}</p>
          </div>
          <span className="ghost-status">{upcomingProject.status}</span>
        </div>
      )}
    </div>
  );
}
