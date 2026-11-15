import type { ReactNode } from "react";

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="section reveal" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="section-sub">{subtitle}</p>
      {children}
    </section>
  );
}
