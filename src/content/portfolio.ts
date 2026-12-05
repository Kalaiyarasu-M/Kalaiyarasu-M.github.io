import {
  Clock,
  Lightbulb,
  MessagesSquare,
  RefreshCw,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

// All portfolio text lives here so it can be changed in one place.

export const profile = {
  name: "M. Kalaiyarasu",
  initials: "MK",
  role: "Student and Aspiring Developer",
  intro:
    "I'm a student and fresher who loves building fast, clean and interactive websites. I enjoy turning ideas into real projects and I'm ready to learn and grow in my first role.",
  location: "India",
  email: "your.email@example.com",
  phone: "+91 00000 00000",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  resumeFile: "/downloads/resume.pdf",
  resumeFileName: "M-Kalaiyarasu-Resume.pdf",
};

export const about = {
  paragraphs: [
    "I'm a developer who enjoys the whole journey of building for the web, from the first sketch to the final polish. I care about small details: smooth interactions, readable layouts and pages that load quickly.",
    "When I'm not coding, I'm usually learning a new tool, improving an old project or exploring how good products are designed.",
  ],
  facts: [
    { label: "Education", value: "B.E. Computer Science and Engineering" },
    { label: "Location", value: "India" },
    { label: "Focus", value: "Web development" },
    { label: "Open to", value: "Internships and fresher roles" },
  ],
};

export type TechnicalSkill = { name: string; level: number };

export const technicalSkills: TechnicalSkill[] = [
  { name: "HTML", level: 92 },
  { name: "CSS", level: 88 },
  { name: "JavaScript", level: 84 },
  { name: "React", level: 78 },
  { name: "Python", level: 70 },
  { name: "Git and GitHub", level: 80 },
];

export type SoftSkill = { name: string; note: string; icon: LucideIcon };

export const softSkills: SoftSkill[] = [
  { name: "Communication", note: "Clear updates, clear ideas", icon: MessagesSquare },
  { name: "Teamwork", note: "Good work happens together", icon: Users },
  { name: "Problem solving", note: "Break it down, then build", icon: Lightbulb },
  { name: "Time management", note: "Deadlines are promises", icon: Clock },
  { name: "Adaptability", note: "New tools, no problem", icon: RefreshCw },
  { name: "Creativity", note: "Fresh angles on old problems", icon: Sparkles },
];

export type Project = {
  title: string;
  description: string;
  tools: string[];
  demo?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    title: "Weather Now",
    description:
      "A weather app that shows live conditions and a five-day forecast for any city, with a clean card layout.",
    tools: ["HTML", "CSS", "JavaScript", "REST API"],
    code: "https://github.com/your-username",
  },
  {
    title: "Task Flow",
    description:
      "A to-do manager with drag-and-drop boards, due dates and progress tracking to keep the day organised.",
    tools: ["React", "Tailwind CSS", "Local storage"],
    code: "https://github.com/your-username",
  },
  {
    title: "Shop Lite",
    description:
      "A small online store front with product search, filters and a working cart, built to feel quick on phones.",
    tools: ["React", "JavaScript", "CSS"],
    code: "https://github.com/your-username",
  },
  {
    title: "Quiz Master",
    description:
      "A timed quiz game with score tracking, categories and animated feedback for right and wrong answers.",
    tools: ["HTML", "CSS", "JavaScript"],
    code: "https://github.com/your-username",
  },
];

export const resumeHighlights = [
  "Education and coursework",
  "Technical and soft skills",
  "Projects with details",
  "Contact information",
];

export const navSections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;
