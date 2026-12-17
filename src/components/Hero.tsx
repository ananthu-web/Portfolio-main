"use client";

import { useEffect, useRef, useState } from "react";
import HeroDeck from "./HeroDeck";
import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from "framer-motion";

const ROTATING_TITLES = [
  "Full Stack Software Engineer",
  "React / Next.js Developer",
  "Node.js and PostgreSQL Engineer",
];

/* Small "+" marks scattered on the intro board. */
const Plus = ({ className }: { className: string }) => (
  <span aria-hidden="true" className={`absolute -translate-x-1/2 -translate-y-1/2 text-neutral-500 text-sm leading-none select-none ${className}`}>
    +
  </span>
);

/* One row of letters riding a travelling sine wave, like the reference:
   each letter slides up and down with the wave, leans along its slope (skewY),
   squashes at the crests and is slanted (skewX) so the word reads as one
   flowing ribbon. The outlined row runs in opposite phase so the two cross. */
const WAVE_PERIOD = 3.6; // seconds per cycle
const WAVE_STEP = 0.38; // phase offset per letter, radians
const WAVE_AMP = 0.17; // vertical travel, in em
const WAVE_SLANT = -8; // static italic lean, degrees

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
}) => {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const dir = outline ? -1 : 1;

  const apply = (t: number) => {
    refs.current.forEach((el, i) => {
      if (!el) return;
      const p = (t * 2 * Math.PI) / WAVE_PERIOD - i * WAVE_STEP;
      const y = dir * Math.sin(p) * WAVE_AMP + dir * -0.1;
      const lean = dir * Math.cos(p) * 5; // skewY follows the wave's slope
      const squash = 1 - 0.14 * Math.abs(Math.sin(p));
      el.style.transform = `translateY(${y}em) skewX(${WAVE_SLANT}deg) skewY(${lean}deg) scaleY(${squash})`;
    });
  };

  useAnimationFrame((t) => {
    if (!reduceMotion) apply(t / 1000);
  });
  useEffect(() => {
    if (reduceMotion) apply(0);
  }, [reduceMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span aria-hidden="true" className={`flex ${className}`}>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          ref={(el: HTMLSpanElement | null) => {
            refs.current[i] = el;
          }}
          className={`inline-block will-change-transform ${outline ? "text-transparent" : ""}`}
          style={outline ? { WebkitTextStroke: "1.5px #0a0a0a" } : undefined}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.04 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
};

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

  return (
    <section id="home" className="relative h-full">
      {/* ── The whole home screen: one edge-to-edge board, no page scroll ── */}
      <div className="relative h-full overflow-hidden bg-neutral-300 text-neutral-950">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-300 to-neutral-400"
          />

          {/* Layout follows the reference board: a 14% / 86% column grid,
              wordmark centred at ~20% height, captions and "+" marks on one
              line at 36%, the red bar from 5.4% down to that line. */}

          {/* top row */}
          <p className="absolute top-[5.4%] left-[6%] sm:left-[14%] font-display font-extrabold uppercase leading-[0.95] text-sm md:text-lg">
            Welcome
            <br />
            to my
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="absolute top-[5.4%] right-[6%] sm:right-[14%] w-7 h-7 md:w-8 md:h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v12M6 12h12" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>

          {/* "+" marks: a top row and a row on the caption line */}
          <Plus className="top-[6.5%] left-[37%]" />
          <Plus className="top-[6.5%] left-[63%]" />
          <Plus className="top-[6.5%] left-[96%]" />
          <Plus className="top-[36%] left-[3.8%]" />
          <Plus className="top-[36%] left-[37%]" />
          <Plus className="top-[36%] left-[63%]" />
          <Plus className="top-[36%] left-[96%]" />

          {/* side triangles */}
          <span
            aria-hidden="true"
            className="absolute top-[21%] left-[3%] sm:left-[4.3%] w-2.5 h-3.5 bg-neutral-950"
            style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
          />
          <span
            aria-hidden="true"
            className="absolute top-[21%] right-[3%] sm:right-[4.3%] w-2.5 h-3.5 bg-neutral-950"
            style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
          />

          {/* red bar: about 1.56 x the wordmark's font size wide */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            style={{ x: "-50%" }}
            className="absolute left-1/2 top-[5.4%] h-[30.6%] w-[calc(min(10.2vw,12.5vh)*1.56)] bg-primary origin-top"
          />

          {/* PORTFOLIO wordmark: solid + outlined layers waving past each other */}
          <div className="absolute left-0 right-0 top-[20.5%] -translate-y-1/2 flex justify-center">
            <h1 className="relative font-display font-bold uppercase text-[min(10.2vw,12.5vh)] leading-none tracking-tight">
              <span className="sr-only">Ananthu Vinod NM, Portfolio</span>
              <WaveWord word="Portfolio" outline reduceMotion={!!reduceMotion} />
              <WaveWord word="Portfolio" reduceMotion={!!reduceMotion} className="absolute inset-0" />
            </h1>
          </div>

          {/* name / role captions, on the "+" line */}
          <p className="absolute top-[36%] -translate-y-[30%] left-[6%] sm:left-[14%] font-display text-[0.55rem] md:text-[0.65rem] font-semibold uppercase tracking-[0.15em]">
            Ananthu Vinod NM
          </p>
          <div
            className="absolute top-[39.5%] sm:top-[36%] -translate-y-[30%] right-[6%] sm:right-[14%] h-4 overflow-hidden text-right"
            aria-live="off"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={titleIndex}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="font-display text-[0.55rem] md:text-[0.65rem] font-semibold uppercase tracking-[0.15em]"
              >
                {ROTATING_TITLES[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="sr-only">
            Full Stack Software Engineer. I build and run production ERP systems end to end, from database design to Play
            Store release to Linux server.
          </p>

          {/* rotating card wheel; click a card to open it full screen */}
          <HeroDeck />
          <p className="hidden sm:block absolute bottom-4 left-5 md:left-10 font-display text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white mix-blend-difference z-20">
            Tap a card
          </p>
          <a
            href="/Ananthu_Vinod_NM_Resume.pdf"
            download
            className="absolute bottom-4 right-5 md:right-10 font-display text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white mix-blend-difference underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary z-20"
          >
            ↓ Resume
          </a>
      </div>
    </section>
  );
};

export default Hero;
