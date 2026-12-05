import { Check, Download, FileText } from "lucide-react";
import { profile, resumeHighlights } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function Resume() {
  return (
    <section id="resume" className="bg-surface px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="04"
          title="Resume"
          subtitle="Everything about my education, skills and work in one page."
        />
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12">
            <div aria-hidden className="blob blob-c" />
            <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <FileText className="size-10 text-primary" />
                <h3 className="mt-5 font-display text-3xl font-semibold text-foreground">
                  Grab a copy of my resume
                </h3>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {resumeHighlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="size-4 shrink-0 text-primary" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={profile.resumeFile}
                download={profile.resumeFileName}
                data-testid="resume-download"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-lg font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
              >
                <Download className="size-5" />
                Download resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
