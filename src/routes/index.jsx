import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { Toaster } from "@/components/ui/sonner";
import { IntroCurtain } from "@/components/portfolio/IntroCurtain";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { TechStack, WhatIBuild } from "@/components/portfolio/TechStack";
import { Projects } from "@/components/portfolio/Projects";
import { Experience, Education } from "@/components/portfolio/Experience";
import { Contact, Footer } from "@/components/portfolio/Contact";
import { ResumeModalProvider } from "@/components/portfolio/ResumeModal";
const DESCRIPTION =
  "Portfolio of Aakila Nifaha, Full Stack Developer specializing in React, FastAPI, Python, MongoDB, and modern web applications.";

const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aakila Nifaha | Full Stack Developer" },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Aakila Nifaha, Full Stack Developer, React Developer, FastAPI, Python, MongoDB, Node.js, Portfolio",
      },
      { name: "author", content: "Aakila Nifaha" },
      { property: "og:title", content: "Aakila Nifaha | Full Stack Developer" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aakila Nifaha | Full Stack Developer" },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Aakila Nifaha",
          jobTitle: "Full Stack Developer",
          email: "mailto:aakilanifaha0@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Cuddalore",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          sameAs: ["https://github.com/Aakila21", "https://linkedin.com/in/aakila-nifaha"],
          knowsAbout: [
            "React",
            "FastAPI",
            "Python",
            "MongoDB",
            "Node.js",
            "Express.js",
            "PHP",
            "MySQL",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  return (
    <main className="relative">
      <ResumeModalProvider>
        <IntroCurtain onDone={() => setReady(true)} />
        <motion.div
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
        />
        <Nav />
        <Hero />
        <div style={{ opacity: ready ? 1 : 0, transition: "opacity 0.6s" }}>
          <About />
          <TechStack />
          <WhatIBuild />
          <Projects />
          <Experience />
          <Education />
          <Contact />
          <Footer />
        </div>
        <Toaster position="bottom-right" />
      </ResumeModalProvider>
    </main>
  );
}
export { Route };