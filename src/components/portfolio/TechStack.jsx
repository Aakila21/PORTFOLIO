import { motion } from "motion/react";
import { Code2, Server, Database, Terminal, Wrench, Sparkles } from "lucide-react";
import { TECH, BUILDS } from "./data";
import { Reveal, SectionHeading } from "./primitives";
const ICONS = [Code2, Server, Database, Terminal, Wrench];
function TechStack() {
  return (
    <section id="stack" className="dark relative bg-background px-5 py-6 md:px-10 md:py-8">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          kicker="Chapter Two"
          title="The toolkit."
          subtitle="Tools I reach for daily, and the ones I keep sharp for when a project demands them."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TECH.map((group, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={group.title} delay={i * 0.07}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group glass-card relative h-full overflow-hidden p-4"
                >
                  <div className="absolute inset-x-0 top-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                  <motion.div
                    whileHover={{ rotate: 12 }}
                    className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 text-foreground transition-colors duration-300 group-hover:border-accent group-hover:bg-accent/10"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.div>
                  <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((it) => (
                      <li
                        key={it}
                        className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.1em] text-foreground/80 uppercase transition-colors duration-300 group-hover:border-accent/60 group-hover:text-foreground"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function WhatIBuild() {
  return (
    <section className="relative overflow-hidden bg-ink px-5 py-24 text-ink-foreground md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="font-mono text-[11px] tracking-[0.35em] text-ink-foreground/60 uppercase">
              Chapter Three
            </span>
          </div>
          <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-tight md:text-6xl">
            What I build.
          </h2>
        </Reveal>

        <div className="grid gap-px bg-ink-foreground/12 sm:grid-cols-2 lg:grid-cols-3">
          {BUILDS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ scale: 1.015 }}
                className="group h-full bg-ink p-8 transition-colors duration-500 hover:bg-ink-foreground/[0.04]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-ink-foreground/40">
                    0{i + 1}
                  </span>
                  <Sparkles className="h-4 w-4 text-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <h3 className="mt-6 text-2xl tracking-tight">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-foreground/60">{b.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export { TechStack, WhatIBuild };