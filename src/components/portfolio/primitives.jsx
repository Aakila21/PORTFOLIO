import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "motion/react";
import { cn } from "@/lib/utils";
function Reveal({ children, delay = 0, y = 28, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
function SectionHeading({ kicker, title, subtitle, align = "left" }) {
  return (
    <Reveal className={cn("mb-6 md:mb-8", align === "center" && "text-center")}>
      <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="h-px w-10 bg-accent" />
        <span className="font-mono text-[11px] font-bold tracking-[0.35em] text-muted-foreground uppercase">
          {kicker}
        </span>
      </div>
      <h2 className="mt-3 text-3xl leading-[1.05] font-medium tracking-tight text-balance text-foreground md:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-3 max-w-xl text-base leading-relaxed text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
function Counter({ to, suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
function MagneticButton({ children, href, variant = "solid", className, download, onClick, type }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const styles = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300",
    variant === "solid" && "bg-ink text-ink-foreground hover:bg-ink/90",
    variant === "accent" && "bg-accent text-accent-foreground hover:brightness-105",
    variant === "outline" &&
      "border border-ink/25 text-foreground hover:border-ink hover:bg-ink hover:text-ink-foreground",
    className,
  );
  const inner = (
    <motion.span className="inline-flex items-center gap-2" style={{ x: sx, y: sy }}>
      {children}
    </motion.span>
  );
  const common = {
    className: styles,
    onMouseMove: handleMove,
    onMouseLeave: () => {
      x.set(0);
      y.set(0);
    },
    whileHover: { scale: 1.04 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring", stiffness: 300, damping: 20 },
  };
  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        download={download}
        target={href.startsWith("http") ? "_blank" : void 0}
        rel={href.startsWith("http") ? "noreferrer" : void 0}
        {...common}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button ref={ref} type={type ?? "button"} onClick={onClick} {...common}>
      {inner}
    </motion.button>
  );
}
function NewsClipping({ className, children, rotate = -2 }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: rotate * 3, y: 20 }}
      whileInView={{ opacity: 1, rotate, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "paper-grain torn-edge px-4 py-2 font-mono text-[10px] tracking-[0.25em] uppercase shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
export { Counter, MagneticButton, NewsClipping, Reveal, SectionHeading };