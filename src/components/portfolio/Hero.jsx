import { useRef } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import newsprint from "@/assets/newsprint.jpeg";
import portrait from "@/assets/portrait.jpeg";
import { PROFILE } from "./data";
import { MagneticButton } from "./primitives";
import { useResumeModal } from "./ResumeModal";
function Hero() {
  const sectionRef = useRef(null);
  const openResume = useResumeModal();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });
  const { scrollY } = useScroll();
  const paperY = useTransform(scrollY, [0, 900], [0, -80]);
  const paperScale = useTransform(scrollY, [0, 900], [1, 0.92]);
  const paperOpacity = useTransform(scrollY, [0, 650], [1, 0]);
  const leftTear = useTransform(scrollY, [0, 900], ["0%", "-38%"]);
  const rightTear = useTransform(scrollY, [0, 900], ["0%", "38%"]);
  const frameOpacity = useTransform(scrollY, [0, 800], [1, 0]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 8);
  };
  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={onMove}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="relative flex min-h-screen items-start justify-center overflow-hidden bg-background px-4 pt-24 pb-6 md:px-10 md:pt-28 md:pb-10"
    >
      {/* newspaper collage halves that tear apart on scroll */}
      <motion.div
        style={{ x: leftTear, opacity: frameOpacity }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-cover bg-left grayscale"
      >
        <div
          className="h-full w-full opacity-90"
          style={{ backgroundImage: `url(${newsprint})`, backgroundSize: "cover" }}
        />
      </motion.div>
      <motion.div
        style={{ x: rightTear, opacity: frameOpacity }}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 grayscale"
      >
        <div
          className="h-full w-full scale-x-[-1] opacity-90"
          style={{ backgroundImage: `url(${newsprint})`, backgroundSize: "cover" }}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />

      <motion.div
        style={{ y: paperY, scale: paperScale, opacity: paperOpacity }}
        className="relative z-10 w-full max-w-3xl"
      >
        <motion.div
          style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.4, ease: [0.16, 1, 0.3, 1] }}
          className="paper-grain torn-edge relative px-7 py-8 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_24px_60px_-24px_rgba(0,0,0,0.45),0_70px_100px_-60px_rgba(0,0,0,0.5)] md:px-16 md:py-10"
        >
          <div className="news-strip mb-5 flex flex-wrap items-center justify-between gap-2 py-2 font-mono text-[9px] tracking-[0.3em] uppercase md:text-[10px]">
            <span>The Daily Build</span>
            <span className="hidden sm:inline">Edition No. 01</span>
            <span>{PROFILE.location}</span>
          </div>

          <p className="font-display text-lg text-muted-foreground italic">
            The next story is mine.
          </p>
          <h1 className="mt-2 text-[13vw] leading-[0.88] font-medium tracking-tight sm:text-6xl md:text-8xl">
            AAKILA
            <br />
            NIFAHA
          </h1>

          <div className="mt-5 flex flex-col gap-2 border-t border-ink/20 pt-5">
            <p className="font-display text-2xl md:text-3xl">{PROFILE.role}</p>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {PROFILE.tagline}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              {PROFILE.stack}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <MagneticButton href="#projects" variant="solid">
              Explore My Work{" "}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </MagneticButton>
            <MagneticButton onClick={openResume} variant="outline">
              Resume <Download className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* overlapping portrait — outside the torn clip so it isn't cut off */}
        <motion.div
          initial={{ opacity: 0, x: 40, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, delay: 2.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -right-2 top-28 z-20 hidden w-[260px] md:block lg:-right-12 lg:top-32 lg:w-[320px]"
        >
          <div className="paper-grain rotate-2 p-2 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)]">
            <img
              src={portrait}
              alt="Portrait of Aakila Nifaha, full stack developer"
              loading="eager"
              className="h-[300px] w-full object-cover object-top contrast-[1.05] lg:h-[360px]"
            />
            <p className="mt-2 text-center font-mono text-[9px] tracking-[0.3em] uppercase">
              Fig. 01 — The Developer
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4 }}
        style={{ opacity: paperOpacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center"
      >
        <ArrowDown className="mx-auto h-4 w-4 animate-bounce" />
        <p className="mt-2 font-mono text-[9px] tracking-[0.35em] uppercase">Scroll</p>
      </motion.div>
    </section>
  );
}
export { Hero };