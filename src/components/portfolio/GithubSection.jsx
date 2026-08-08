import { motion } from "motion/react";
import { Github, Star, GitFork } from "lucide-react";
import { REPOS, PROFILE } from "./data";
import { Reveal } from "./primitives";
const WEEKS = 30;
const DAYS = 7;
function level(w, d) {
  const n = (Math.sin(w * 1.7 + d * 2.3) + Math.cos(w * 0.6 - d)) * 0.5 + 0.5;
  return Math.min(4, Math.floor(n * 4.6));
}
const SHADES = ["bg-ink/8", "bg-accent/25", "bg-accent/50", "bg-accent/75", "bg-accent"];
function GithubSection() {
  return (
    <section
      id="github"
      className="relative overflow-hidden bg-ink px-5 py-24 text-ink-foreground md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="font-mono text-[11px] tracking-[0.35em] text-ink-foreground/60 uppercase">
              Chapter Eight
            </span>
          </div>
          <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-tight md:text-6xl">
            Written in commits.
          </h2>
        </Reveal>

        <Reveal>
          <div className="rounded-lg border border-ink-foreground/12 p-6 md:p-8">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <p className="truncate font-mono text-[11px] tracking-[0.2em] text-ink-foreground/60 uppercase">
                Contribution graph
              </p>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink-foreground/20 px-4 py-2 text-xs transition-colors hover:bg-ink-foreground hover:text-ink"
              >
                <Github className="h-3.5 w-3.5" /> Profile
              </a>
            </div>

            <div className="mt-6 overflow-x-auto pb-2">
              <div className="flex gap-[3px]">
                {Array.from({ length: WEEKS }).map((_, w) => (
                  <div key={w} className="flex flex-col gap-[3px]">
                    {Array.from({ length: DAYS }).map((__, d) => (
                      <motion.span
                        key={d}
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: (w * DAYS + d) * 16e-4 }}
                        className={`h-3 w-3 rounded-[2px] ${SHADES[level(w, d)]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-ink-foreground/10 pt-6 sm:grid-cols-4">
              {[
                ["940+", "Contributions"],
                ["48", "Repositories"],
                ["120+", "Pull requests"],
                ["7", "Languages"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl">{v}</p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-ink-foreground/50 uppercase">
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {REPOS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -6 }}
                className="block h-full rounded-lg border border-ink-foreground/12 p-6 transition-colors duration-300 hover:border-accent/60"
              >
                <p className="font-mono text-sm text-accent">{r.name}</p>
                <p className="mt-2 text-sm text-ink-foreground/60">{r.desc}</p>
                <div className="mt-5 flex items-center gap-5 font-mono text-[10px] tracking-[0.2em] text-ink-foreground/50 uppercase">
                  <span>{r.lang}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" /> {r.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" /> {Math.round(r.stars / 4)}
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export { GithubSection };
