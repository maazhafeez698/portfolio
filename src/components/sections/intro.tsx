import type { CSSProperties } from "react";
import { labels } from "@/content/labels";
import { site } from "@/content/site";
import { socialLinks } from "@/content/social-links";
import { ExtLink } from "@/components/ui/ext-link";
import { Icon, iconNameFor } from "@/components/ui/icons";
import { ResumeDialog } from "@/components/ui/resume-dialog";
import { RichText } from "@/components/ui/rich-text";
import { contactEmailHref } from "@/lib/contact";

export function Intro() {
  return (
    <section className="intro reveal" aria-label={labels.intro.aria}>
      <p className="lead">
        <RichText value={site.intro.lead} />
      </p>
      <p>{site.intro.body}</p>
      <div className="intro-actions">
        <div className="intro-action">
          <span className="intro-action-label">{labels.intro.contact}</span>
          <ExtLink href={contactEmailHref} className="btn intro-action-button">
            <Icon name="mail" strokeWidth={1.7} />
            {labels.intro.email}
          </ExtLink>
        </div>
        {site.resume && (
          <div className="intro-action">
            <span className="intro-action-label">{labels.intro.resumeCaption}</span>
            <ResumeDialog />
          </div>
        )}
      </div>
      <div className="socials">
        <span>{labels.intro.socials}</span>
        {socialLinks.map((s) => (
          <ExtLink key={s.id} href={s.href} style={{ "--c": s.color } as CSSProperties} aria-label={`${s.label}, ${s.handle}`}>
            <i className={`social-icon social-icon-${s.id}`} aria-hidden="true">
              <Icon name={iconNameFor(s.id, s.icon)} />
            </i>
            {s.label}
          </ExtLink>
        ))}
      </div>
    </section>
  );
}
