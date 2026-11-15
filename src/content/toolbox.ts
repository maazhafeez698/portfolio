export type DeviconClass =
  | "devicon-javascript-plain"
  | "devicon-typescript-original"
  | "devicon-html5-plain"
  | "devicon-css3-plain"
  | "devicon-react-original"
  | "devicon-nextjs-plain"
  | "devicon-tailwindcss-original"
  | "devicon-nodejs-plain"
  | "devicon-express-original"
  | "devicon-openapi-plain"
  | "devicon-trpc-plain"
  | "devicon-mongodb-plain"
  | "devicon-mongoose-original"
  | "devicon-postgresql-plain"
  | "devicon-prisma-original"
  | "devicon-redis-plain"
  | "devicon-socketio-original"
  | "devicon-apachekafka-original"
  | "devicon-jwt-plain"
  | "devicon-oauth-plain"
  | "devicon-git-plain"
  | "devicon-github-original"
  | "devicon-docker-plain"
  | "devicon-postman-plain"
  | "devicon-vercel-original"
  | "devicon-amazonwebservices-plain"
  | "devicon-githubactions-plain";

export type SimpleToolIcon =
  | "drizzle"
  | "zod"
  | "gemini"
  | "openai"
  | "cloudinary"
  | "resend"
  | "paddle"
  | "render";

export type GenericToolIcon = "sql" | "websockets" | "custom-auth" | "joi";

export type ToolIcon =
  | { type: "devicon"; className: DeviconClass }
  | { type: "simple"; name: SimpleToolIcon }
  | { type: "generic"; name: GenericToolIcon };

export type ToolGroup = {
  caption: string;
  items: Array<{ name: string; color: string; icon: ToolIcon }>;
};

const d = (className: DeviconClass): ToolIcon => ({ type: "devicon", className });
const s = (name: SimpleToolIcon): ToolIcon => ({ type: "simple", name });
const g = (name: GenericToolIcon): ToolIcon => ({ type: "generic", name });
const t = (name: string, color: string, icon: ToolIcon) => ({ name, color, icon });

export const toolbox: ToolGroup[] = [
  {
    caption: "Languages",
    items: [
      t("JavaScript", "#f7df1e", d("devicon-javascript-plain")),
      t("TypeScript", "#3178c6", d("devicon-typescript-original")),
      t("SQL", "#f29111", g("sql")),
    ],
  },
  {
    caption: "Frontend",
    items: [
      t("HTML5", "#e34f26", d("devicon-html5-plain")),
      t("CSS3", "#1572b6", d("devicon-css3-plain")),
      t("React", "#61dafb", d("devicon-react-original")),
      t("Next.js", "#ededed", d("devicon-nextjs-plain")),
      t("Tailwind CSS", "#38bdf8", d("devicon-tailwindcss-original")),
    ],
  },
  {
    caption: "Backend & API",
    items: [
      t("Node.js", "#5fa04e", d("devicon-nodejs-plain")),
      t("Express.js", "#9a9aa1", d("devicon-express-original")),
      t("REST APIs", "#22c55e", d("devicon-openapi-plain")),
      t("tRPC", "#398ccb", d("devicon-trpc-plain")),
    ],
  },
  {
    caption: "Database & ORM",
    items: [
      t("MongoDB", "#47a248", d("devicon-mongodb-plain")),
      t("Mongoose", "#ef5b25", d("devicon-mongoose-original")),
      t("PostgreSQL", "#4f8bc9", d("devicon-postgresql-plain")),
      t("Drizzle ORM", "#c5f74f", s("drizzle")),
      t("Prisma ORM", "#5a67d8", d("devicon-prisma-original")),
      t("Redis", "#dc382d", d("devicon-redis-plain")),
    ],
  },
  {
    caption: "Real-time & Communication",
    items: [
      t("Socket.IO", "#a78bfa", d("devicon-socketio-original")),
      t("WebSockets", "#22d3ee", g("websockets")),
      t("Redis Pub/Sub", "#dc382d", d("devicon-redis-plain")),
    ],
  },
  {
    caption: "Auth & Security",
    items: [
      t("JWT", "#d63aff", d("devicon-jwt-plain")),
      t("Social Logins", "#ea4335", d("devicon-oauth-plain")),
      t("Custom Authentication", "#9a9aa1", g("custom-auth")),
      t("Joi", "#21a179", g("joi")),
      t("Zod", "#3068b7", s("zod")),
    ],
  },
  {
    caption: "AI & Integrations",
    items: [
      t("Google Gemini", "#8e75ff", s("gemini")),
      t("OpenAI", "#10a37f", s("openai")),
      t("Cloudinary", "#3448c5", s("cloudinary")),
      t("Resend", "#e8e8e8", s("resend")),
      t("Paddle", "#3ddc97", s("paddle")),
    ],
  },
  {
    caption: "Tools & Deployment",
    items: [
      t("Git", "#f05032", d("devicon-git-plain")),
      t("GitHub", "#e8e8e8", d("devicon-github-original")),
      t("Docker", "#2496ed", d("devicon-docker-plain")),
      t("Postman", "#ff6c37", d("devicon-postman-plain")),
      t("Vercel", "#e8e8e8", d("devicon-vercel-original")),
      t("Render", "#46e3b7", s("render")),
      t("AWS", "#ff9900", d("devicon-amazonwebservices-plain")),
      t("GitHub Actions", "#2088ff", d("devicon-githubactions-plain")),
    ],
  },
];
