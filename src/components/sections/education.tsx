import Image from "next/image";
import { features } from "@/config/features";
import { certificates } from "@/content/certificates";
import { education } from "@/content/education";
import { labels } from "@/content/labels";
import { CertificateViewer } from "@/components/certificates/certificate-viewer";
import { ExtLink } from "@/components/ui/ext-link";

function CertificateEmblem() {
  return (
    <svg className="certificate-emblem" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 7h28a4 4 0 0 1 4 4v31a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4Z" fill="#4387C8" />
      <path d="M21 15h22M21 21h16" stroke="#F5F5F5" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="34" r="9" fill="#F2C94C" />
      <path d="m28 33 2.7 2.7L36.5 30" stroke="#1D426F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m26 41-1.5 13 7.5-4 7.5 4L38 41" fill="#E57B52" />
      <path d="m26 41-1.5 13 7.5-4 7.5 4L38 41" stroke="#F5F5F5" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function EducationSection() {
  return (
    <div className="credential-grid">
      {education.map((e) => (
        <article key={e.institution} className="card credential-card education-card">
          <div className="credential-head">
            <ExtLink href={e.href} className="numl-logo-link" aria-label={`${e.institution} (${e.shortName}) ${labels.education.website}`}>
              {e.logo && <Image src={e.logo.src} alt="" aria-hidden="true" width={e.logo.width} height={e.logo.height} sizes="(max-width: 600px) 25vw, 96px" className="numl-emblem" />}
              <span className="numl-wordmark" aria-hidden="true">
                {e.shortName}
              </span>
            </ExtLink>
            <span className="credential-label">{labels.education.education}</span>
          </div>
          <h3>
            <ExtLink href={e.href}>{e.institution}</ExtLink>
          </h3>
          <p className="credential-degree">{e.degree}</p>
          <p className="credential-meta">
            {e.detail} <span aria-hidden="true">·</span> {e.date}
          </p>
          <div className="coursework">
            <h4>{labels.education.coursework}</h4>
            <p>{e.coursework}</p>
          </div>
        </article>
      ))}
      {certificates.length > 0 && (
        <article className="card credential-card certifications-card">
          <div className="credential-head">
            <CertificateEmblem />
            <span className="credential-label">{labels.education.certificates}</span>
          </div>
          <div className="certification-list">
            {certificates.map((c) => (
              <div key={c.id} className="certification-item">
                <span className="certification-mark" aria-hidden="true">
                  +
                </span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.detail}</p>
                  <div className="certification-links">
                    {c.preview && features.certificateViewer ? (
                      <CertificateViewer certificate={{ ...c, preview: c.preview }} />
                    ) : (
                      c.file && <ExtLink href={c.file} target="_blank" rel="noopener noreferrer">{labels.education.viewCertificate}</ExtLink>
                    )}
                    {c.links?.map((link) => (link.href ? <ExtLink key={link.label} href={link.href}>{link.label}</ExtLink> : <span key={link.label}>{link.label}</span>))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      )}
    </div>
  );
}
