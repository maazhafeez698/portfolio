import { interests } from "@/content/interests";
import { RichText } from "@/components/ui/rich-text";

export function InterestsSection() {
  return (
    <div className="interest-grid">
      {interests.map((it, i) => (
        <article key={it.title} className="card interest">
          <span className="num" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{it.title}</h3>
          <p>
            <RichText value={it.text} />
          </p>
        </article>
      ))}
    </div>
  );
}
