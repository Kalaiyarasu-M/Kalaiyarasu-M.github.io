import { about } from "@/content/portfolio";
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
      </div>
    </section>
  );
}
