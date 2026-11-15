import Image from "next/image";
import type { ProjectPreview } from "@/content/types";

const gridOn = new Set([2, 5, 9, 13, 16, 21, 24, 28, 33, 37]);

export function ProjectPreviewView({ preview }: { preview: ProjectPreview }) {
  if (preview.type === "image") {
    return (
      <div className="preview preview-image">
        <div className="preview-toolbar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-screen">
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes="(min-width: 768px) 360px, calc(100vw - 28px)"
            className="project-preview-image"
          />
        </div>
      </div>
    );
  }
  return (
    <div className={`preview tone-${preview.tone}`}>
      <em>{preview.caption}</em>
      {preview.kind === "form" && (
        <div className="mock-form" aria-hidden="true">
          <b>Customer feedback</b>
          <div>How was your visit?</div>
          <div>★ ★ ★ ★ ☆</div>
          <u>Next question</u>
        </div>
      )}
      {preview.kind === "events" && (
        <svg viewBox="0 0 200 80" width="78%" fill="none" stroke="#fff" fontSize="9" role="img" aria-label="Diagram: a location event goes to Kafka, then to a live-delivery consumer and a MongoDB history consumer">
          <rect x="2" y="30" width="46" height="20" rx="4" />
          <rect x="78" y="30" width="46" height="20" rx="4" />
          <rect x="150" y="4" width="48" height="20" rx="4" />
          <rect x="150" y="56" width="48" height="20" rx="4" />
          <path d="M48 40h30M124 36l26-20M124 44l26 20" />
          <g fill="#fff" stroke="none" textAnchor="middle">
            <text x="25" y="43">Producer</text>
            <text x="101" y="43">Kafka</text>
            <text x="174" y="17">Live</text>
            <text x="174" y="69">History</text>
          </g>
        </svg>
      )}
      {preview.kind === "grid" && (
        <div className="mock-grid" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i} className={gridOn.has(i) ? "k" : undefined} />
          ))}
        </div>
      )}
    </div>
  );
}
