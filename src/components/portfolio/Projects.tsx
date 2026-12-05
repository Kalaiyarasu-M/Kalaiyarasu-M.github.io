import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { MouseEvent } from "react";
import { projects, type Project } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 220, damping: 20 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), spring);

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-[border-color,box-shadow] hover:border-primary/60 hover:shadow-glow"
    >
      <p className="font-display text-sm text-primary">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tools.map((t) => (
          <li
            key={t}
            className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
          >
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-foreground hover:text-primary"
          >
            Live demo <ArrowUpRight className="size-4" />
          </a>
        )}
        {project.code && (
          <a
            href={project.code}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-foreground hover:text-primary"
          >
            <Code2 className="size-4" /> View code
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="03"
          title="Projects"
          subtitle="A few things I've built and learned from."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
