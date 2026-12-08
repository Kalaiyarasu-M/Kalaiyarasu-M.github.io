import {
  BookOpen,
  Clock,
  Lightbulb,
  MessagesSquare,
  RefreshCw,
  SearchCheck,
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
  location: "Chennai, India",
  email: "m.kalaiyarasu007@gmail.com",
  phone: "+91 76049 93366",
  linkedin: "https://www.linkedin.com/in/m-kalaiyarasu-090003375",
  github: "https://github.com/Kalaiyarasu-M",
  resumeFile: "/downloads/resume.pdf",
  resumeFileName: "M-Kalaiyarasu-Resume.pdf",
};

export const about = {
  paragraphs: [
    "Motivated and detail-oriented B.Tech Computer Science and Business Systems (CSBS) student with a strong interest in web development, software engineering, and problem-solving. Skilled in programming fundamentals, database management, and responsive web design, with hands-on experience in academic and personal projects. Eager to apply technical knowledge, explore emerging technologies, and contribute effectively to internships and collaborative environments.",
  ],
  facts: [
    { label: "Name", value: "Kalaiyarasu M" },
    { label: "Professional title", value: "Web Development Enthusiast" },
    { label: "Location", value: "Chennai, India" },
    { label: "Open to", value: "Internships and fresher roles" },
  ],
};

export type EducationItem = {
  institution: string;
  qualification: string;
  year: string;
  result: string;
};

export const education: EducationItem[] = [
  {
    institution: "Easwari Engineering College",
    qualification: "B.Tech CSBS",
    year: "2024–2028 (ongoing)",
    result: "CGPA 7.9/10 (up to 4th semester)",
  },
  {
    institution: "P.A.K. Palanisamy Hr. Sec. School",
    qualification: "Class XII",
    year: "2023–2024",
    result: "85.3%",
  },
  {
    institution: "Model Matriculation Hr. Sec. School",
    qualification: "Class X",
    year: "2021–2022",
    result: "84.6%",
  },
];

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
  { name: "Problem-Solving", note: "Break it down, then build", icon: Lightbulb },
  { name: "Communication", note: "Clear updates, clear ideas", icon: MessagesSquare },
  { name: "Teamwork", note: "Good work happens together", icon: Users },
  { name: "Time Management", note: "Deadlines are promises", icon: Clock },
  { name: "Adaptability", note: "New tools, no problem", icon: RefreshCw },
  { name: "Attention to Detail", note: "Small things done right", icon: SearchCheck },
  { name: "Continuous Learning", note: "Always picking up something new", icon: BookOpen },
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
    code: "https://github.com/Kalaiyarasu-M",
  },
  {
    title: "Task Flow",
    description:
      "A to-do manager with drag-and-drop boards, due dates and progress tracking to keep the day organised.",
    tools: ["React", "Tailwind CSS", "Local storage"],
    code: "https://github.com/Kalaiyarasu-M",
  },
  {
    title: "Shop Lite",
    description:
      "A small online store front with product search, filters and a working cart, built to feel quick on phones.",
    tools: ["React", "JavaScript", "CSS"],
    code: "https://github.com/Kalaiyarasu-M",
  },
  {
    title: "Quiz Master",
    description:
      "A timed quiz game with score tracking, categories and animated feedback for right and wrong answers.",
    tools: ["HTML", "CSS", "JavaScript"],
    code: "https://github.com/Kalaiyarasu-M",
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
