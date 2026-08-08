import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useResumeModal } from "./ResumeModal";
const LINKS = [
  { label: "About", id: "about" },
  { label: "Stack", id: "stack" },
  { label: "Work", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const openResume = useResumeModal();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent bg-background/90 backdrop-blur-md transition-all duration-500",
        scrolled ? "border-ink/10 shadow-sm" : "",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 md:px-10",
          scrolled ? "py-3" : "py-6",
        )}
      >
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-sm text-ink-foreground">
            AN
          </span>
          <span className="truncate font-mono text-[12px] font-bold tracking-[0.35em] uppercase">
            Aakila Nifaha
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="group relative font-mono text-[13px] font-bold tracking-[0.2em] text-foreground uppercase transition-colors hover:text-accent"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button
            type="button"
            onClick={openResume}
            className="font-mono text-[13px] font-bold tracking-[0.2em] text-foreground uppercase transition-colors hover:text-accent"
          >
            Resume
          </button>
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2 font-mono text-[13px] font-bold tracking-[0.2em] text-ink-foreground uppercase transition-transform duration-300 hover:scale-105"
          >
            Hire me
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={cn(
              "h-px w-5 bg-foreground transition-transform",
              open && "translate-y-[3px] rotate-45",
            )}
          />
          <span
            className={cn(
              "h-px w-5 bg-foreground transition-transform",
              open && "-translate-y-[3px] -rotate-45",
            )}
          />
        </button>
      </div>

      {open ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="paper-grain overflow-hidden border-y border-ink/15 md:hidden"
        >
          <div className="flex flex-col px-6 py-4">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-ink/10 py-3 font-mono text-xs tracking-[0.25em] uppercase"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openResume();
              }}
              className="py-3 text-left font-mono text-xs tracking-[0.25em] text-accent-foreground uppercase"
            >
              Resume
            </button>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
export { Nav };