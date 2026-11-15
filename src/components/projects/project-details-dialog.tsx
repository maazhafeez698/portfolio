"use client";

import { labels } from "@/content/labels";
import type { Project } from "@/content/types";
import { ExtLink } from "@/components/ui/ext-link";
import { Modal, useModal } from "@/components/ui/modal";
import { ProjectPreviewView } from "./project-preview";

export function ProjectDetailsDialog({ project }: { project: Project }) {
  const modal = useModal();

  return (
    <>
      <button
        type="button"
        className="btn secondary mt-auto"
        onClick={modal.open}
        aria-haspopup="dialog"
        aria-controls={`project-dialog-${project.slug}`}
      >
        {labels.projects.explore}
        {" ↗"}
      </button>
      <Modal
        modal={modal}
        id={`project-dialog-${project.slug}`}
        aria-labelledby={`project-dialog-title-${project.slug}`}
        className="project-details-dialog !m-auto h-[min(760px,96dvh)] !w-[min(920px,100vw)] !max-w-[calc(100vw-24px)] !max-h-none overflow-hidden rounded-[18px] border border-[var(--ln)] bg-[var(--sf)] p-0 text-[var(--tx)] shadow-[0_30px_90px_#000a]"
      >
        <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-0 md:grid-rows-1 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="flex min-h-0 flex-col gap-2 bg-[var(--bg)] p-3 md:p-4">
            <div className="project-dialog-preview relative aspect-[2.6] w-full flex-none overflow-hidden rounded-xl border border-[var(--ln)] bg-[var(--sf)] md:aspect-auto md:min-h-0 md:flex-1">
              <ProjectPreviewView preview={project.preview} />
            </div>
            <div className="project-dialog-facts hidden flex-wrap gap-2 md:flex">
              {project.facts?.map((fact) => (
                <div key={fact.label} className="min-w-0 flex-1 rounded-lg border border-[var(--ln)] bg-[var(--sf)] px-2 py-1.5">
                  <b className="block text-base leading-tight">{fact.value}</b>
                  <span className="text-[10px] leading-tight text-[var(--mu)]">{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex h-full min-h-0 min-w-0 flex-col justify-center overflow-hidden p-3 sm:p-4 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex flex-wrap gap-2">
                  {project.badges.map((badge) => (
                    <span key={badge} className="badge px-2 text-[10px]">{badge}</span>
                  ))}
                </div>
                <h2 id={`project-dialog-title-${project.slug}`} className="font-serif text-2xl leading-tight md:text-3xl">
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--ln)] text-xl text-[var(--mu)] transition hover:border-[var(--dm)] hover:text-[var(--tx)]"
                onClick={modal.close}
                aria-label={labels.projects.close}
                autoFocus
              >
                ×
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[var(--mu)] md:text-sm">
              {project.summary}
            </p>

            {project.facts && (
              <dl className="mt-1.5 grid grid-cols-3 gap-1.5 md:hidden">
                {project.facts.map((fact) => (
                  <div key={fact.label} className="rounded-md border border-[var(--ln)] px-2 py-1.5">
                    <dt className="font-serif text-sm leading-none">{fact.value}</dt>
                    <dd className="m-0 mt-1 text-[9px] leading-tight text-[var(--mu)]">{fact.label}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-2">
              <h3 className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--dm)]">
                {labels.projects.technologies}
              </h3>
              <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology} className="rounded-md border border-[var(--ln)] px-2 py-1 font-mono text-[10px] text-[var(--mu)]">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3">
              <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--dm)]">
                {labels.projects.notes}
              </h3>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
                {project.notes.map((note) => (
                  <div key={note.label}>
                    <dt className="mb-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--dm)]">
                      {note.label}
                    </dt>
                    <dd className="m-0 text-[10px] leading-snug text-[var(--mu)] md:text-xs">
                      {note.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--ln)] pt-3">
              {project.links.map((link) =>
                link.href ? (
                  <ExtLink key={link.label} href={link.href} className={`btn !m-0 !min-h-0 !justify-center !whitespace-nowrap !px-2 !py-2 !text-[11px]${link.primary ? "" : " secondary"}`}>
                    {link.label}
                    {" ↗"}
                  </ExtLink>
                ) : (
                  <span key={link.label} className="btn pending !m-0 !min-h-0 !justify-center !whitespace-nowrap !px-2 !py-2 !text-[11px]">{link.label}</span>
                ),
              )}
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
