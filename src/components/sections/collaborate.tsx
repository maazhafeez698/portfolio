import { collaborate } from "@/content/collaborate";
import { labels } from "@/content/labels";
import { site } from "@/content/site";
import { ExtLink } from "@/components/ui/ext-link";
import { Icon } from "@/components/ui/icons";
import { contactEmailHref } from "@/lib/contact";

export function CollaborateSection() {
  return (
    <>
      <div className="collab-grid">
        {collaborate.map((c) => (
          <article key={c.title} className="card collab-card">
            <Icon name={c.icon} className="contribution-icon" />
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
      <p className="cta">
        {site.closing.text} <span>{site.closing.accent}</span>
      </p>
      <ExtLink href={contactEmailHref} className="btn">
        {labels.collaborate.email} ↗
      </ExtLink>
      <a href="#top" className="btn secondary">
        {labels.collaborate.backToTop}
      </a>
    </>
  );
}
