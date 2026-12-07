import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import type { FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: Phone,
  },
  {
    label: "Location",
    value: profile.location,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`,
    icon: MapPin,
  },
  {
    label: "LinkedIn",
    value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: profile.github.replace(/^https?:\/\/(www\.)?/, ""),
    href: profile.github,
    icon: Github,
  },
];

export function Contact() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="05"
          title="Contact"
          subtitle="Have an idea, a role or just a hello? I'd love to hear from you."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <ul className="grid content-start gap-4">
            {links.map((l, i) => (
              <Reveal key={l.label} delay={i * 0.07}>
                <li className="list-none">
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:translate-x-1 hover:border-primary/60"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-muted text-primary">
                      <l.icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                        {l.label}
                      </span>
                      <span className="block truncate font-display text-lg font-medium text-foreground">
                        {l.value}
                      </span>
                    </span>
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="space-y-5 rounded-3xl border border-border bg-card p-7 sm:p-9"
            >
              <div className="space-y-2">
                <Label htmlFor="contact-name">Your name</Label>
                <Input id="contact-name" name="name" required maxLength={100} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" name="message" required rows={6} maxLength={2000} />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Send className="size-4" />
                Send message
              </button>
              <p className="text-center text-sm text-muted-foreground">
                This opens your email app with the message ready to send.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8 text-center text-sm text-muted-foreground sm:px-8">
      Designed and built by {profile.name}
    </footer>
  );
}
