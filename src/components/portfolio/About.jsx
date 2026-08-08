import { motion } from "motion/react";
import { Download } from "lucide-react";
import candid from "@/assets/candid.jpeg";
import { PROFILE, STATS } from "./data";
import { Counter, MagneticButton, Reveal, SectionHeading } from "./primitives";

export function About() {
  return (
    <section id="about" className="relative px-5 pt-8 pb-8 md:px-10 md:pt-10 md:pb-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="Chapter One"
          title="From classrooms to production code."
          subtitle="A short version of the story so far."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <motion.div
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="paper-grain -rotate-2 p-3 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.55)]"
              >
                <div className="overflow-hidden">
                  <motion.img
                    src={candid}
                    alt="Aakila Nifaha sitting outdoors"
                    loading="lazy"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-[300px] w-full object-cover md:h-[380px]"
                  />
                </div>
                <div className="news-strip mt-3 flex items-center justify-between py-1.5 font-mono text-[9px] tracking-[0.25em] uppercase">
                  <span>Profile</span>
                  <span>Fig. 02</span>
                </div>
              </motion.div>
              <div className="absolute -right-3 -bottom-5 rotate-3 bg-accent px-4 py-2 font-mono text-[10px] tracking-[0.25em] text-accent-foreground uppercase shadow-lg">
                Available for work
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="font-display text-2xl leading-snug text-pretty md:text-3xl">
                Full stack developer, MCA candidate, and a serial finisher of side projects.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                <p>{PROFILE.intro}</p>
                <p>{PROFILE.intro2}</p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-6">
                <MagneticButton href={PROFILE.resume} download variant="accent">
                  Download Resume <Download className="h-4 w-4" />
                </MagneticButton>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-3 gap-px border border-ink/10 bg-ink/10 sm:grid-cols-3">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.08}>
                  <div className="h-full bg-background p-5 transition-colors duration-300 hover:bg-muted">
                    <p className="font-display text-4xl tracking-tight md:text-5xl">
                      <Counter to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}