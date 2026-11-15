import { Geist_Mono, Newsreader, Source_Sans_3 } from "next/font/google";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const fontVariables = `${serif.variable} ${sans.variable} ${mono.variable}`;
