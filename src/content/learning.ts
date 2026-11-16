import type { Rich } from "./types";

export type LearningStep = { date: string; title: string; text: Rich; tags?: string[]; current?: boolean };

export const learning: LearningStep[] = [
  {
    date: "2024",
    title: "Building my foundations",
    text: [
      "Started my Computer Science journey by focusing on C++, Object-Oriented Programming, Data Structures & Algorithms, and programming fundamentals.",
    ],
  },
  {
    date: "2025",
    title: "Exploring software development",
    text: [
      "Shifted my focus towards software engineering and full-stack web development. Started learning frontend, backend, and databases while building projects and learning from experienced developers.",
    ],
  },
  {
    date: "Sep 2025 – Jan 2026",
    title: "Strengthening web development skills",
    text: [
      "Completed ",
      { b: "The Web Developer Bootcamp 2026" },
      " by Colt Steele on Udemy, strengthening my foundations in HTML, CSS, JavaScript, and full-stack development.",
    ],
  },
  {
    date: "Jan 2026 – Jul 2026",
    title: "Structured learning",
    text: [
      "Joined ",
      { b: "WebDev Cohort 2026" },
      " by Chai aur Code, a six-month learning program covering modern frontend and backend development, TypeScript, databases, application architecture, and deployment.",
    ],
  },
  {
    date: "2026 – Present",
    title: "Learning by building",
    text: [
      "Continuously exploring new technologies and applying what I learn through projects like Dockett, LiveTrack, and One Million Checkboxes. Each project helps me gain practical experience and improve my development skills.",
    ],
  },
  {
    date: "What's next",
    title: "Keep growing",
    text: [
      "Continuing to explore AI, Cloud, and System Design while working towards becoming a better software engineer. Open to internships, development collaborations, and software volunteering opportunities with startups in Pakistan.",
    ],
    current: true,
  },
];
