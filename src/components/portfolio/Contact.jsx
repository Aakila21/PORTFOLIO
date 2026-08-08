import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Linkedin, Github, Send } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "./data";
import { MagneticButton, Reveal, SectionHeading } from "./primitives";

const DETAILS = [
  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: PROFILE.linkedinHandle,
    href: PROFILE.linkedin,
  },
  { icon: Github, label: "GitHub", value: PROFILE.githubHandle, href: PROFILE.github },
  {
    icon: MapPin,
    label: "Location",
    value: PROFILE.location,
    href: "https://www.google.com/maps/search/?api=1&query=No.+37,+Sonagar+Street,+Cuddalore+Old+Town,+Cuddalore+607003",
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in every field.");
      return;
    }
    try {
      const res = await fetch(`https://formspree.io/f/xdenawge`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });
      if (res.ok) {
        toast.success("Message sent! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      } else {
        toast.error("Couldn't send right now. Please try again.");
      }
    } catch {
      toast.error("Couldn't send right now. Please try again.");
    }
  };

  const field =
    "w-full border-b border-ink-foreground/20 bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent";

  return (
    <section id="contact" className="dark relative bg-background px-5 pt-8 pb-16 md:px-10 md:pt-10 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="Last Chapter"
          title="Have an idea worth building?"
          subtitle="Let's create something useful. Open to internships, full-time roles and freelance builds."
        />

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="space-y-6">
            <div className="space-y-px bg-ink-foreground/10">
              {DETAILS.map((d, i) => {
              const Icon = d.icon;
              const inner = (
                <motion.div
                  whileHover={{ x: 6 }}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 bg-background p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-foreground/20 text-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
                      {d.label}
                    </span>
                    <span className="block truncate text-sm text-foreground">{d.value}</span>
                  </span>
                </motion.div>
              );
              return (
                <Reveal key={d.label} delay={i * 0.06}>
                  {d.href ? (
                    <a
                      href={d.href}
                      target={d.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </Reveal>
              );
            })}
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=No.+37,+Sonagar+Street,+Cuddalore+Old+Town,+Cuddalore+607003"
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden rounded-none border border-ink-foreground/15"
            >
              <iframe
                title="Location map"
                src="https://www.google.com/maps?q=No.+37,+Sonagar+Street,+Cuddalore+Old+Town,+Cuddalore+607003&output=embed"
                className="h-64 w-full grayscale invert-0 md:h-72"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={submit} className="glass-card space-y-7 p-7 md:p-10">
              <div>
                <label
                  htmlFor="name"
                  className="font-mono text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase"
                >
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  className={field}
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="font-mono text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={field}
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="font-mono text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={`${field} resize-none`}
                  placeholder="Tell me about the project…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <input
                type="hidden"
                name="_subject"
                value={`Portfolio enquiry from ${form.name || "someone"}`}
              />
              <MagneticButton type="submit" variant="accent">
                Send message <Send className="h-4 w-4" />
              </MagneticButton>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-10 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <p className="truncate font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
          Designed &amp; Developed by Aakila Nifaha
        </p>
        <p className="shrink-0 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}