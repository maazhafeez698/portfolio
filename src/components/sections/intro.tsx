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
      <p className="intro-cta">{site.intro.cta}</p>
      <nav className="socials" aria-label={labels.intro.socials}>
        {socialLinks.map((s) => (
          <ExtLink key={s.id} href={s.href} className={`social-link social-link-${s.id}`} style={{ "--social-color": s.color } as CSSProperties} data-tooltip={s.label} aria-label={`${s.label}: ${s.handle}`}>
            <Icon name={iconNameFor(s.id, s.icon)} />
          </ExtLink>
        ))}
        <ExtLink href={contactEmailHref} className="social-link" data-tooltip={labels.intro.email} aria-label={labels.intro.contact}>
          <Icon name="mail" />
        </ExtLink>
        {site.resume && <ResumeDialog />}
      </nav>
    </section>
  );
}
