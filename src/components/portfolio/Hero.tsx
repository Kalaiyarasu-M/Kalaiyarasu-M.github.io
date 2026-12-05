import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";

function TypedRole({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(text.length);
      return;
    }
    if (count >= text.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 700 : 75);
    return () => clearTimeout(t);
  }, [count, text, reduce]);

  return (
    <p className="mt-5 font-display text-2xl font-medium text-primary sm:text-3xl">
      <span className="sr-only">{text}</span>
      <span aria-hidden data-testid="typed-role">
        {text.slice(0, count)}
        <span className="caret ml-0.5 inline-block h-[1em] w-0.5 translate-y-1 bg-primary" />
      </span>
    </p>
  );
}

export function Hero() {
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 pb-16 sm:px-8"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="grid-fade absolute inset-0" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground"
          >
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            Available for new opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="mt-6 font-display text-5xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-7xl"
          >
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <TypedRole text={profile.role} />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              View projects
              <ArrowDown className="size-4" />
            </a>
            <a
              href={profile.resumeFile}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-display font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Download className="size-4" />
              Download resume
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto w-64 sm:w-80"
        >
          <div className="profile-ring relative aspect-square rounded-full p-1.5">
            <div className="grid size-full place-items-center rounded-full bg-card">
              <span className="font-display text-7xl font-bold text-gradient sm:text-8xl">
                {profile.initials}
              </span>
            </div>
          </div>
          <div className="float-slow absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm whitespace-nowrap text-foreground">
            <MapPin className="size-4 text-primary" />
            {profile.location}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
