import Image from "next/image";
import { features } from "@/config/features";
import { site } from "@/content/site";
import { Clock } from "@/components/ui/clock";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const waves = Array.from({ length: 18 }, (_, i) => {
  let d = "";
  for (let x = 0; x <= 740; x += 10) {
    const y = 40 + i * 6 + Math.sin(x / 70 + i * 0.45) * (10 + i * 0.9) + Math.sin(x / 23 + i) * 2;
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return { d, opacity: (0.12 + i * 0.02).toFixed(2) };
});

export function Header() {
  return (
    <header>
      <div className="banner">
        {site.banner ? (
          <Image
            src={site.banner}
            alt=""
            fill
            sizes="100vw"
            className="banner-image"
            priority
          />
        ) : (
          <svg viewBox="0 0 740 190" preserveAspectRatio="none" aria-hidden="true">
            {waves.map((w) => (
              <path key={w.opacity} d={w.d} fill="none" stroke="#fff" strokeOpacity={w.opacity} strokeWidth={1} />
            ))}
          </svg>
        )}
        {features.themeToggle && <ThemeToggle />}
        {features.clock && <Clock />}
      </div>
      <div className="identity">
        <div className="avatar">
          <Image src={site.avatar.src} alt={site.avatar.alt} width={site.avatar.width} height={site.avatar.height} sizes="120px" loading="eager" fetchPriority="high" />
        </div>
        <div className="role">
          <h1 className="name">{site.name}</h1>
          <p>
            {site.title} · {site.location}
          </p>
        </div>
      </div>
    </header>
  );
}
