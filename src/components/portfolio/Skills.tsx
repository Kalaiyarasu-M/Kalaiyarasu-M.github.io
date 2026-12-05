import { motion } from "motion/react";
import { Code2, HeartHandshake } from "lucide-react";
import { softSkills, technicalSkills } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="bg-surface px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="02"
          title="Skills"
          subtitle="What I work with, and how I work with people."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <section
              aria-labelledby="technical-skills"
              className="h-full rounded-3xl border border-border bg-card p-7 sm:p-9"
            >
              <h3
                id="technical-skills"
                className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Code2 className="size-5" />
                </span>
                Technical skills
              </h3>
              <ul className="mt-8 space-y-6">
                {technicalSkills.map((s, i) => (
                  <li key={s.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-medium text-foreground">{s.name}</span>
                      <span className="text-sm text-muted-foreground tabular-nums">
                        {s.level}%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={s.name}
                      aria-valuenow={s.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
                    >
                      <motion.div
                        className="h-full rounded-full bg-gradient-primary"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.15 + i * 0.08, ease: "easeOut" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.1}>
            <section
              aria-labelledby="soft-skills"
              className="h-full rounded-3xl border border-border bg-card p-7 sm:p-9"
            >
              <h3
                id="soft-skills"
                className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <HeartHandshake className="size-5" />
                </span>
                Soft skills
              </h3>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {softSkills.map((s, i) => (
                  <motion.li
                    key={s.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.1 + i * 0.07 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/60"
                  >
                    <s.icon className="size-6 text-primary" />
                    <p className="mt-3 font-display font-semibold text-foreground">{s.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>
                  </motion.li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
