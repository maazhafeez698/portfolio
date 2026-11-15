"use client";
import { useEffect, useRef, useState } from "react";
import { labels } from "@/content/labels";

type Item = { id: string; label: string };

export function SectionNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState("");
  const dock = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    dock.current?.querySelector<HTMLElement>(".on")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [active]);

  const links = () =>
    items.map((i) => (
      <a key={i.id} href={`#${i.id}`} className={i.id === active ? "on" : undefined} aria-current={i.id === active ? "location" : undefined}>
        {i.label}
      </a>
    ));

  return (
    <>
      <nav className="rail" aria-label="Page index">
        <span className="rail-title">{labels.navigate}</span>
        {links()}
      </nav>
      <nav className="dock" ref={dock} aria-label="Sections">
        {links()}
      </nav>
    </>
  );
}
