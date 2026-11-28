import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "dockett",
    title: "Dockett",
    badges: ["Flagship", "Live"],
    pinned: true,
    flagship: true,
    summary: "ChaiForms hackathon SaaS for creating forms with conditional logic and verified responses.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "AWS EC2"],
    accent: "#ff5722",
    facts: [
      { value: "12", label: "field types" },
      { value: "8", label: "ready-to-use templates" },
      { value: "10", label: "typed API domains" },
    ],
    notes: [
      { label: "Product", text: "12 question types, 8 templates, conditional logic, respondent verification, analytics, and CSV export." },
      { label: "Data integrity", text: "Immutable SHA-256 versions; responses validate against the exact published form." },
      { label: "Architecture", text: "TypeScript monorepo: Next.js, Express, tRPC, Zod, Drizzle, PostgreSQL; 10 typed API domains." },
      { label: "Delivery", text: "Gemini form generation; optional Cloudinary/Paddle; Docker deploys to EC2 with health checks and rollback." },
    ],
    preview: { type: "image", src: "/projects/dockett.webp", alt: "Dockett form-builder dashboard with AI generation, form analytics and templates" },
    links: [
      { label: "Open live app", href: "https://dockett.maazhafeez.com/", primary: true },
      { label: "GitHub", href: "https://github.com/maazhafeez698/dockett" },
    ],
  },
  {
    slug: "livetrack",
    title: "LiveTrack",
    badges: ["Learning project"],
    summary: "Authenticated live location sharing: Kafka separates Socket.IO updates from MongoDB history, with Leaflet for the map.",
    technologies: ["Kafka", "Socket.IO", "MongoDB", "Leaflet"],
    accent: "#b8ca4a",
    notes: [
      { label: "Event flow", text: "Kafka feeds separate consumer groups for live Socket.IO delivery and MongoDB history." },
      { label: "Security", text: "JWT access and refresh tokens, HTTP-only cookies, email verification, password reset and rate limiting." },
      { label: "Scope", text: "A learning project for event-driven design, not a production-scale tracking system." },
    ],
    preview: { type: "image", src: "/projects/livetrack.webp", alt: "LiveTrack location-sharing sign-in screen" },
    links: [
      { label: "GitHub", href: "https://github.com/maazhafeez698/kafka-live-location-tracker" },
      { label: "No live demo available" },
    ],
  },
  {
    slug: "one-million-checkboxes",
    title: "One Million Checkboxes",
    badges: ["Performance"],
    summary: "A live, shared 1,000,000-cell canvas backed by Redis bitmaps, atomic updates and viewport-based rendering.",
    technologies: ["Redis", "Socket.IO", "TypeScript", "Lua"],
    accent: "#7668ff",
    notes: [
      { label: "Storage", text: "Redis bitmaps represent 1,000,000 cells in about 125 KB of raw bit data." },
      { label: "Synchronization", text: "Lua scripts apply atomic updates; Redis Pub/Sub distributes changes through Socket.IO." },
      { label: "Rendering", text: "Chunked loading and viewport-based rendering limit browser work; rate limiting protects shared state." },
    ],
    preview: { type: "image", src: "/projects/one-million-checkboxes.webp", alt: "One Million Checkboxes shared canvas with live activity and checked-cell counts" },
    links: [
      { label: "GitHub", href: "https://github.com/maazhafeez698/million-checkboxes" },
      { label: "No live demo available" },
    ],
  },
];

export const upcomingProject: { title: string; text: string; status: string } | null = {
  title: "More in the works",
  text: "New projects are taking shape. Check back soon.",
  status: "IN DEVELOPMENT",
};
