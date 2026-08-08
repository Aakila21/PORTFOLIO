import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, Plus } from "lucide-react";
import { PROJECTS } from "./data";
import { Reveal, SectionHeading } from "./primitives";
function Projects() {
  const [open, setOpen] = useState(0);
  return (
    <section id="projects" className="relative px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="Chapter Four"
          title="Selected case studies."
          subtitle="Three builds, documented the way I would hand them to a team: problem, solution, architecture."
        />

        <div className="space-y-6">
          {PROJECTS.map((p, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={p.name} delay={i * 0.08}>
                <motion.article layout className="glass-card hover-lift overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-5 p-6 text-left md:p-9"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase">
                        {p.tag}
                      </span>
                      <h3 className="mt-2 text-3xl tracking-tight md:text-5xl">{p.name}</h3>
                      <p className="mt-2 font-display text-lg italic text-accent-foreground/70">
                        {p.hook}
                      </p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {p.overview}
                      </p>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 border-t border-ink/10 p-6 md:grid-cols-2 md:p-9">
                          <div className="space-y-6">
                            <Block label="Problem" text={p.problem} />
                            <Block label="Solution" text={p.solution} />
                            <Block label="Architecture" text={p.architecture} />
                          </div>
                          <div className="space-y-6">
                            <div>
                              <Label>Key Features</Label>
                              <ul className="mt-3 space-y-2">
                                {p.features.map((f) => (
                                  <li
                                    key={f}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                  >
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <Label>Tech Stack</Label>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {p.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-3 pt-2">
                              <a
                                href={p.repo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs text-ink-foreground transition-transform duration-300 hover:scale-105"
                              >
                                <Github className="h-3.5 w-3.5" /> GitHub
                              </a>
                              {p.demo ? (
                                <a
                                  href={p.demo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-xs transition-colors duration-300 hover:bg-ink hover:text-ink-foreground"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Label({ children }) {
  return (
    <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
      {children}
    </span>
  );
}
function Block({ label, text }) {
  return (
    <div>
      <Label>{label}</Label>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
export { Projects };
