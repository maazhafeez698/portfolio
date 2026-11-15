import { labels } from "@/content/labels";
import { writing } from "@/content/writing";
import { ExtLink } from "@/components/ui/ext-link";

export function WritingSection() {
  return (
    <div className="card">
      {writing.map((a) => (
        <ExtLink key={a.title} href={a.href} className="writing-row">
          <div>
            <div className="writing-heading">
              <h3>{a.title}</h3>
              {a.highlight && <span className="writing-badge">{a.highlight}</span>}
            </div>
            <p>{a.description}</p>
          </div>
          <span className="arrow" aria-hidden="true">
            {labels.writing.read} ↗
          </span>
        </ExtLink>
      ))}
    </div>
  );
}
