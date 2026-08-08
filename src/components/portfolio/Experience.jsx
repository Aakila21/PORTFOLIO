import { motion } from "motion/react";
import { Award, GraduationCap } from "lucide-react";
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from "./data";
import { Reveal, SectionHeading } from "./primitives";
function Experience() {
  return (
    <section id="experience" className="dark relative bg-background px-5 py-8 md:px-10 md:py-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Chapter Five" title="Where I've worked." />

        <div className="relative border-l border-ink-foreground/15 pl-6 md:pl-12">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.1}>
              <div className="group relative pb-8 last:pb-0">
                <span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-ink-foreground transition-all duration-300 group-hover:scale-150 group-hover:bg-accent md:-left-[55px]" />
                <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
                  {e.period}
                </span>
                <h3 className="mt-2 text-xl tracking-tight text-foreground md:text-2xl">
                  {e.role}
                </h3>
                <p className="mt-1 font-display text-lg text-accent italic">{e.company}</p>
                <ul className="mt-3 space-y-1.5">
                  {e.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {e.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink-foreground/20 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-foreground/80 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function Certifications() {
  return (
    <section id="certifications" className="relative px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Chapter Six" title="Certifications." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -8, rotate: i % 2 === 0 ? -0.8 : 0.8 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="paper-grain group h-full border border-ink/10 p-7 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-start justify-between">
                  <Award className="h-5 w-5 transition-colors duration-300 group-hover:text-accent" />
                  <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">
                    {c.year}
                  </span>
                </div>
                <h3 className="mt-6 text-xl leading-snug font-bold tracking-tight">{c.name}</h3>
                <p className="mt-2 font-mono text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
                  {c.issuer}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function Education() {
  return (
    <section id="education" className="relative px-5 pt-16 pb-8 md:px-10 md:pt-24 md:pb-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Chapter Six" title="Education." />
        <div className="grid gap-5 md:grid-cols-2">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.1}>
              <div className="glass-card hover-lift h-full p-8">
                <GraduationCap className="h-5 w-5 text-accent" />
                <span className="mt-5 block font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  {e.period}
                </span>
                <h3 className="mt-2 text-2xl leading-snug tracking-tight">{e.school}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export { Certifications, Education, Experience };