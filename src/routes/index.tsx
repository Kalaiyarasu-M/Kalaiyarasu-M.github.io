import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { About } from "@/components/portfolio/About";
import { Contact, Footer } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import { Projects } from "@/components/portfolio/Projects";
import { Resume } from "@/components/portfolio/Resume";
import { Skills } from "@/components/portfolio/Skills";

const title = "M. Kalaiyarasu | Student Developer Portfolio";
const description =
  "Portfolio of M. Kalaiyarasu: about, technical and soft skills, projects, resume download and contact.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
