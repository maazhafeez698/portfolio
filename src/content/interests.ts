import type { Rich } from "./types";

export type Interest = { title: string; text: Rich };

export const interests: Interest[] = [
  {
    title: "Building useful products",
    text: ["I enjoy turning ideas into practical software that solves real problems and creates value for users."],
  },
  {
    title: "The business behind the product",
    text: [
      "I'm interested in understanding user needs, what makes a product valuable, and how thoughtful decisions contribute to product growth.",
    ],
  },
  {
    title: "Making software dependable",
    text: [
      "I like exploring how to make applications more reliable, secure, and maintainable as they grow and evolve.",
    ],
  },
  {
    title: "Beyond the code",
    text: [
      "I enjoy considering the decisions behind good software, balancing technical choices with user needs and business goals.",
    ],
  },
  {
    title: "Areas I'm exploring",
    text: [
      "I'm particularly interested in ",
      { b: "AI, Cloud, and System Design" },
      ", and continuously expanding my knowledge in these areas.",
    ],
  },
];
