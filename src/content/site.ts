import type { Rich } from "./types";

const resumeHref: string | null = "/resume.pdf";

export const site = {
  name: "Maaz Hafeez",
  title: "Software Engineer",
  location: "Pakistan",
  timezone: "Asia/Karachi",
  timezoneLabel: "PKT",
  url: "https://maazhafeez.com",
  locale: "en_US",
  description:
    "Maaz Hafeez is a software engineer building modern web applications and exploring backend engineering: APIs, data modelling and real-time systems.",
  tagline: "Backend engineering in progress",
  banner: null as string | null,
  avatar: { src: "/images/maaz.webp", alt: "Portrait of Maaz Hafeez", width: 1024, height: 1024 },
  resume: resumeHref
    ? { href: resumeHref, downloadName: "Maaz-Hafeez-Resume.pdf", title: "Maaz Hafeez — Resume" }
    : null,
  contact: {
    email: "maazhafeez.dev@gmail.com",
    client: "gmail" as "gmail" | "mailto",
    subject: "Hello Maaz — let's connect",
    message: ["Hi Maaz,", "", "I came across your portfolio and would like to talk with you about ", "", "Looking forward to hearing from you."],
  },
  intro: {
    lead: [
      "I build ",
      { b: "complete web products" },
      ", from interfaces and APIs to databases and deployment, with a focus on writing ",
      { u: "reliable, secure, and maintainable software" },
      ".",
    ] as Rich,
    body: "My interests center on engineering decisions, AI integrations, cloud engineering, and system design. I keep exploring, learning, and applying better engineering practices through hands-on projects.",
    cta: "Currently exploring AI, web, and system design. Open to internships, freelance projects, and thoughtful collaborations.",
  },
  closing: {
    text: "Looking for someone who builds, learns and keeps improving?",
    accent: "Let’s talk.",
  },
  footerNote: "Take things personally.",
};
