import type { ReactNode } from "react";
import type { IconName } from "@/content/types";

const paths: Record<IconName | "mail", ReactNode> = {
  github: <path d="M8.2 19.3c-3.1 1-3.3-1.6-4.8-2.1M15.8 21v-2.8c0-.9.1-1.5-.4-2.1 3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-6.8 0C6.8 1.8 5.6 2.2 5.6 2.2a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7-.5.6-.5 1.2-.5 2.1V21" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7m0-10h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
    </>
  ),
  x: (
    <>
      <path d="m5 4 14 16M19 4 5 20" />
      <path d="M5 4h4l10 16h-4L5 4Z" />
    </>
  ),
  hashnode: (
    <>
      <path d="m12 2.8 9.2 9.2-9.2 9.2L2.8 12 12 2.8Z" />
      <path d="M9 9v6m6-6v6m-6-3h6" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  website: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.6 1.4 1.3 1.6 2.3h4.8c.2-1 .8-1.7 1.6-2.3A7 7 0 0 0 12 2Z" />
      <path d="M12 5v4m-2-2h4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
};

export function Icon({ name, className, strokeWidth = 1.6 }: { name: IconName | "mail"; className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function iconNameFor(id: string, icon?: IconName): IconName {
  const name = icon ?? id;
  return name in paths ? (name as IconName) : "website";
}

