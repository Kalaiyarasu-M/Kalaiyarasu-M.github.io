import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...(className ? { className } : {})}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="font-display text-sm font-medium tracking-[0.3em] text-primary uppercase">
        {number}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>
    </Reveal>
  );
}
