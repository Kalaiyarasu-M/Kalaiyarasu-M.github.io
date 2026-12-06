import { GraduationCap } from "lucide-react";
import { about, education } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="01" title="About me" subtitle="A quick look at who I am." />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <dl className="grid gap-4 sm:grid-cols-2">
            {about.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60">
                  <dt className="text-xs tracking-widest text-primary uppercase">{f.label}</dt>
                  <dd className="mt-2 font-display text-lg font-medium text-foreground">
                    {f.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="mt-16">
          <h3 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
            <GraduationCap className="size-7 shrink-0 text-primary" />
            Education
          </h3>
        </Reveal>
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)] gap-4 border-b border-border px-6 py-4 text-xs tracking-widest text-primary uppercase md:grid">
            <span>Institution</span>
            <span>Qualification</span>
            <span>Year</span>
            <span>Result</span>
          </div>
          <ul>
            {education.map((e, i) => (
              <li key={e.institution} className="border-b border-border last:border-b-0">
                <Reveal delay={i * 0.08}>
                  <div
                    data-testid="education-row"
                    className="grid gap-2 px-6 py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-4"
                  >
                    <p className="min-w-0 font-display text-lg font-medium text-foreground">
                      {e.institution}
                    </p>
                    <p className="min-w-0 text-muted-foreground">{e.qualification}</p>
                    <p className="min-w-0 text-muted-foreground">{e.year}</p>
                    <p className="min-w-0 font-display font-semibold text-primary">{e.result}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
