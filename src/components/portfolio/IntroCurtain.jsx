import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import newsprint from "@/assets/newsprint.jpeg";
const PIECES = [
  { x: "-60%", y: "-40%", r: -14, top: "0%", left: "0%", w: "46%", h: "34%" },
  { x: "60%", y: "-50%", r: 10, top: "0%", left: "48%", w: "52%", h: "28%" },
  { x: "-70%", y: "20%", r: 8, top: "30%", left: "0%", w: "34%", h: "40%" },
  { x: "70%", y: "10%", r: -9, top: "26%", left: "62%", w: "38%", h: "44%" },
  { x: "-40%", y: "70%", r: 12, top: "68%", left: "0%", w: "55%", h: "32%" },
  { x: "40%", y: "80%", r: -11, top: "66%", left: "52%", w: "48%", h: "34%" },
];
function IntroCurtain({ onDone }) {
  const [phase, setPhase] = useState("assemble");
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("tear"), 1450);
    const t2 = setTimeout(() => {
      setPhase("gone");
      onDone();
    }, 2350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);
  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {PIECES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute bg-cover bg-center grayscale"
              style={{
                top: p.top,
                left: p.left,
                width: p.w,
                height: p.h,
                backgroundImage: `url(${newsprint})`,
                backgroundPosition: `${i * 17}% ${i * 23}%`,
              }}
              initial={{ x: p.x, y: p.y, rotate: p.r * 2, opacity: 0 }}
              animate={
                phase === "tear"
                  ? {
                      x: i % 2 === 0 ? "-110%" : "110%",
                      rotate: p.r * 1.5,
                      opacity: 0,
                      transition: { duration: 0.9, ease: [0.7, 0, 0.84, 0] },
                    }
                  : {
                      x: 0,
                      y: 0,
                      rotate: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.9,
                        delay: i * 0.07,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    }
              }
            />
          ))}

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{
                opacity: phase === "tear" ? 0 : 1,
                scale: 1,
                transition: { duration: 0.7, delay: phase === "tear" ? 0 : 0.55 },
              }}
              className="paper-grain torn-edge px-10 py-8 text-center shadow-[0_30px_80px_-40px_rgba(0,0,0,0.7)]"
            >
              <p className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground uppercase">
                The Daily Build
              </p>
              <p className="mt-3 font-display text-3xl tracking-tight md:text-5xl">Aakila Nifaha</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.3em] uppercase">
                Edition No. 01
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export { IntroCurtain };