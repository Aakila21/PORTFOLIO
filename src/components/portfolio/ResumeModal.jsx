import { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, X } from "lucide-react";
import { PROFILE } from "./data";

const ResumeModalContext = createContext(() => {});

function useResumeModal() {
  return useContext(ResumeModalContext);
}

function ResumeModalProvider({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <ResumeModalContext.Provider value={() => setOpen(true)}>
      {children}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 md:p-8"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="paper-grain relative flex h-[88vh] w-full max-w-3xl flex-col overflow-hidden p-3 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] md:p-4"
            >
              <div className="news-strip mb-3 flex items-center justify-between py-2 font-mono text-[10px] tracking-[0.25em] uppercase">
                <span>Resume Preview</span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resume}
                    download="Aakila_Nifaha_Resume.pdf"
                    className="flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-ink-foreground normal-case transition-colors hover:bg-ink/90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    aria-label="Close resume preview"
                    onClick={() => setOpen(false)}
                    className="grid h-7 w-7 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-ink-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <iframe
                title="Resume preview"
                src={`${PROFILE.resume}#toolbar=0`}
                className="h-full w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ResumeModalContext.Provider>
  );
}

export { ResumeModalProvider, useResumeModal };