"use client";
import { useEffect, useRef } from "react";

export function Interactions({ progress = true }: { progress?: boolean }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const glow = (e: PointerEvent) => {
      const t = (e.target as Element).closest<HTMLElement>(".card, .avatar");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const tap = (e: MouseEvent) => {
      if (!matchMedia("(hover: none)").matches) return;
      const target = e.target as Element;
      if (target.closest("a, summary")) return;
      target.closest<HTMLElement>(".card, .avatar, .banner")?.classList.toggle("revealed");
    };

    const timeline = document.querySelector<HTMLElement>("[data-timeline]");
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"));
    let frame = 0;
    const onScroll = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        timeline.style.setProperty("--p", String(Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height))));
        steps.forEach((s) => s.classList.toggle("on", s.getBoundingClientRect().top < innerHeight * 0.62));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(onScroll);
    };

    document.addEventListener("pointermove", glow);
    document.addEventListener("click", tap);
    addEventListener("scroll", schedule, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      document.removeEventListener("pointermove", glow);
      document.removeEventListener("click", tap);
      removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return progress ? <div className="progress" ref={bar} aria-hidden="true" /> : null;
}
