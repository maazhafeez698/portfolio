import { learning } from "@/content/learning";
import { RichText } from "@/components/ui/rich-text";

export function GrowthSection() {
  return (
    <div className="timeline" data-timeline>
      <div className="fill" />
      {learning.map((s) => (
        <div key={s.title} className={`step${s.current ? " now" : ""}`} data-step>
          <time>{s.date}</time>
          <h3>{s.title}</h3>
          <p>
            <RichText value={s.text} />
          </p>
          {s.tags && (
            <div className="meta">
              {s.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
