"use client";

import { useEffect, useState } from "react";
import { Mail, Globe, Linkedin, Download, ArrowDown } from "lucide-react";
import HeroDeck from "./HeroDeck";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ROTATING_TITLES = [
  "Full Stack Software Engineer",
  "React / Next.js Developer",
  "Node.js and PostgreSQL Engineer",
];

const STATS = [
  { value: "8,000+", label: "students managed" },
  { value: "416", label: "passing API tests" },
  { value: "2", label: "production ERPs" },
  { value: "183", label: "REST endpoints" },
];

/* Small "+" marks scattered on the intro board. */
const Plus = ({ className }: { className: string }) => (
  <span aria-hidden="true" className={`absolute text-neutral-500 text-sm leading-none select-none ${className}`}>
    +
  </span>
);

/* One row of letters; each letter rides a sine wave so the word ripples.
   The outlined row runs in the opposite phase, so the two layers cross. */
const WaveWord = ({
  word,
  outline,
  reduceMotion,
  className = "",
}: {
  word: string;
  outline?: boolean;
  reduceMotion: boolean;
  className?: string;
}) => (
  <span aria-hidden="true" className={`flex ${className}`}>
    {word.split("").map((ch, i) => (
      <motion.span
        key={i}
        className={`inline-block ${outline ? "text-transparent" : ""}`}
        style={outline ? { WebkitTextStroke: "2px #0a0a0a" } : undefined}
        initial={{ opacity: 0, y: outline ? "18%" : "-18%" }}
        animate={
          reduceMotion
            ? { opacity: 1, y: outline ? "18%" : "-18%" }
            : {
                opacity: 1,
                y: outline ? ["18%", "-18%", "18%"] : ["-18%", "18%", "-18%"],
                scaleY: [1, 0.82, 1],
              }
        }
        transition={{
          opacity: { duration: 0.5, delay: 0.2 + i * 0.04 },
          y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.14 },
          scaleY: { duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.14 },
        }}
      >
        {ch}
      </motion.span>
    ))}
  </span>
);

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(
      () => setTitleIndex((i) => (i + 1) % ROTATING_TITLES.length),
      3000
    );
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-20 md:pt-24 pb-16 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* ── Intro board (light, like the reel's opening frame) ── */}
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-neutral-300 text-neutral-950 h-[560px] sm:h-[620px] md:h-[680px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-300 to-neutral-400"
          />

          {/* top row */}
          <p className="absolute top-5 left-5 md:top-8 md:left-10 font-display font-extrabold uppercase leading-[0.95] text-sm md:text-lg">
            Welcome
            <br />
            to my
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="absolute top-5 right-5 md:top-8 md:right-10 w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v12M6 12h12" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>

          {/* scattered plus marks */}
          <Plus className="top-[12%] left-[30%]" />
          <Plus className="top-[12%] right-[30%]" />
          <Plus className="top-[38%] left-[4%]" />
          <Plus className="top-[38%] right-[4%]" />
          <Plus className="top-[38%] left-[30%]" />
          <Plus className="top-[38%] right-[30%]" />

          {/* side triangles */}
          <span
            aria-hidden="true"
            className="absolute top-[22%] left-4 md:left-8 w-2.5 h-3.5 bg-neutral-950"
            style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
          />
          <span
            aria-hidden="true"
            className="absolute top-[22%] right-4 md:right-8 w-2.5 h-3.5 bg-neutral-950"
            style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
          />

          {/* red bar */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-[5%] h-[30%] w-[18%] max-w-[140px] bg-primary origin-top"
          />

          {/* PORTFOLIO wordmark: solid + outlined layers waving past each other */}
          <div className="absolute left-0 right-0 top-[13%] md:top-[12%] flex justify-center">
            <h1 className="relative font-display font-extrabold uppercase text-[10.5vw] md:text-[9vw] 2xl:text-[8.5rem] leading-none tracking-tight">
              <span className="sr-only">Ananthu Vinod NM, Portfolio</span>
              <WaveWord word="Portfolio" outline reduceMotion={!!reduceMotion} />
              <WaveWord word="Portfolio" reduceMotion={!!reduceMotion} className="absolute inset-0" />
            </h1>
          </div>

          {/* name / role captions */}
          <p className="absolute top-[40%] left-[6%] md:left-[10%] font-display text-[0.55rem] md:text-[0.65rem] font-semibold uppercase tracking-[0.15em]">
            Ananthu Vinod NM
          </p>
          <p className="absolute top-[45%] md:top-[40%] right-[6%] md:right-[10%] font-display text-[0.55rem] md:text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-right">
            Full Stack Software Engineer
          </p>

          {/* rotating card wheel; click a card to open it full screen */}
          <HeroDeck />
          <p className="hidden sm:block absolute bottom-4 left-5 md:left-10 font-display text-[0.6rem] font-bold uppercase tracking-[0.25em] text-neutral-800 z-10">
            Tap a card
          </p>
        </div>

        {/* ── Intro text + actions (dark) ── */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="space-y-6"
          >
            <p className="font-display font-extrabold uppercase text-3xl sm:text-4xl md:text-5xl leading-[1.05]">
              Ananthu <span className="text-primary">Vinod NM</span>
            </p>

            <div className="h-14 sm:h-8 overflow-hidden" aria-live="off">
              <AnimatePresence mode="wait">
                <motion.p
                  key={titleIndex}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.2em]"
                >
                  <span className="text-primary mr-2">▸</span>
                  {ROTATING_TITLES[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              I build and run production ERP systems end to end, from database design to Play Store release to Linux server.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="space-y-5 lg:justify-self-end"
          >
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/Ananthu_Vinod_NM_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-bold uppercase tracking-wider hover:bg-primary/85 transition-colors"
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="px-6 py-3 border-2 border-foreground rounded-full text-sm font-bold uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors"
              >
                View Work
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:ananthuvinodjr11@gmail.com"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-primary/60 transition-colors text-sm"
              >
                <Mail size={16} className="text-primary" />
                <span>ananthuvinodjr11@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ananthu-vinod-a35063335"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-foreground text-background hover:bg-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/ananthu-web"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-foreground text-background hover:bg-primary transition-colors"
                aria-label="GitHub"
              >
                <Globe size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stat strip */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 mt-14 border-y border-border divide-x divide-border"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-6 text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl md:text-4xl font-extrabold text-primary">{stat.value}</dd>
              <p className="label-spaced text-[0.65rem] mt-2" aria-hidden="true">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.dl>

        <div className="flex justify-center mt-10">
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll to about section"
          >
            <span className="label-spaced text-[0.65rem]">Scroll</span>
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ArrowDown size={18} />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
