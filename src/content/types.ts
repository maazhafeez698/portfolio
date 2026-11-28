import type { ReactNode } from "react";

export type Rich = Array<string | { b: string } | { u: string }>;

export type Tone = "violet" | "teal" | "ember";

export type ProjectPreview =
  | { type: "illustration"; kind: "form" | "events" | "grid"; tone: Tone; caption: string }
  | { type: "image"; src: string; alt: string };

export type ProjectLink = {
  label: string;
  href?: string;
  primary?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  badges: string[];
  pinned?: boolean;
  flagship?: boolean;
  summary: string;
  technologies: string[];
  accent: string;
  facts?: Array<{ value: string; label: string }>;
  notes: Array<{ label: string; text: string }>;
  preview: ProjectPreview;
  links: ProjectLink[];
};

export type IconName = "github" | "linkedin" | "x" | "hashnode" | "youtube" | "instagram" | "discord" | "medium" | "patreon" | "website" | "layers" | "shield" | "lightbulb";

export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
  color: string;
  icon?: IconName;
};

export type LinkItem = {
  label: string;
  href?: string;
};

export type Certificate = {
  id: string;
  title: string;
  detail: string;
  preview?: { src: string; alt: string; width: number; height: number };
  file?: string;
  links?: LinkItem[];
};

export type Education = {
  institution: string;
  shortName: string;
  degree: string;
  detail: string;
  coursework: string;
  date: string;
  href: string;
  logo?: { src: string; width: number; height: number };
};

export type SectionDefinition = {
  id: string;
  nav: string;
  title: string;
  subtitle: string;
  enabled: boolean;
  component: () => ReactNode;
};
