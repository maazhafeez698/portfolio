"use client";
import { labels } from "@/content/labels";
import { site } from "@/content/site";
import { Modal, useModal } from "./modal";

export function ResumeDialog() {
  const modal = useModal();
  const resume = site.resume;
  if (!resume) return null;

  return (
    <>
      <button type="button" className="social-link resume-link" data-tooltip={labels.intro.resume} onClick={modal.open} aria-label={labels.intro.resume} aria-haspopup="dialog" aria-controls="resume-dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
          <path d="M14 4v4h4M9 13h6m-6 3h6" />
        </svg>
      </button>
      <Modal modal={modal} id="resume-dialog" className="resume-dialog" aria-labelledby="resume-dialog-title">
        <div className="resume-dialog-header">
          <h2 id="resume-dialog-title">{resume.title}</h2>
          <div className="resume-dialog-actions">
            <a href={resume.href} download={resume.downloadName} aria-label={labels.resume.download} title={labels.resume.download}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3" />
              </svg>
            </a>
            <button type="button" onClick={modal.close} aria-label={labels.resume.close} title={labels.resume.closeTitle}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
        <iframe className="resume-frame" src={`${resume.href}#view=FitH`} title={labels.resume.frame} loading="lazy" />
      </Modal>
    </>
  );
}
