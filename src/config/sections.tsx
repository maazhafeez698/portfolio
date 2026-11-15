import type { SectionDefinition } from "@/content/types";
import { CollaborateSection } from "@/components/sections/collaborate";
import { EducationSection } from "@/components/sections/education";
import { GrowthSection } from "@/components/sections/growth";
import { InterestsSection } from "@/components/sections/interests";
import { ProjectsSection } from "@/components/sections/projects";
import { ToolboxSection } from "@/components/sections/toolbox";
import { WritingSection } from "@/components/sections/writing";

export const sections: SectionDefinition[] = [
  { id: "projects", nav: "Projects", title: "Projects", subtitle: "Three builds, each chosen to answer a different engineering question.", enabled: true, component: ProjectsSection },
  { id: "interests", nav: "Interests", title: "What interests me", subtitle: "The ideas and challenges that motivate me to build, explore, and keep learning.", enabled: true, component: InterestsSection },
  { id: "toolbox", nav: "Skills", title: "Skills & Technologies", subtitle: "Technologies and tools I've worked with through projects, development, and continuous learning.", enabled: true, component: ToolboxSection },
  { id: "growth", nav: "Growth", title: "How I'm growing", subtitle: "A journey of learning, building, and gradually growing as a software developer.", enabled: true, component: GrowthSection },
  { id: "writing", nav: "Writing", title: "Writing & Knowledge Sharing", subtitle: "A few things I've written while exploring programming, development tools, and computer networking.", enabled: true, component: WritingSection },
  { id: "education", nav: "Education", title: "Education & Certificates", subtitle: "My academic background and certifications.", enabled: true, component: EducationSection },
  { id: "collaborate", nav: "Collaborate", title: "How I like to contribute", subtitle: "The kind of work, thinking, and collaboration I enjoy bringing to projects.", enabled: true, component: CollaborateSection },
];

export const enabledSections = sections.filter((s) => s.enabled);
