"use client";

import { useEffect, useState } from "react";
import HeroDeck from "./HeroDeck";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ROTATING_TITLES = [
  "Full Stack Software Engineer",
  "React / Next.js Developer",
  "Node.js and PostgreSQL Engineer",
];

/* ───────────── Measured from reference-video.mp4 (696 × 744, 60 fps) ─────────────
   All positions are fractions of the screen: x of its width, y of its height.
   Background #dadada, red bar #d84a38.
   "+" marks   rows at y 5.4% / 36.1%; columns x 3.7% / 36.9% / 63.1% / 96.3%
   WELCOME     left 14.0%, top 5.4%, cap ≈ 1.5% of height
   icon        centre x 84.3%, y 7.3%
   red bar     x 42.0% → 58.0% (16% wide), y 5.4% → 36.2%
   wordmark    centred at y 20.4% (waving, not the reference's roll)
   triangles   centre y 20.9%; x 4.2% / 95.8%
   captions    centre y 35.8%; left edge 14.0%, right edge 86.0% */
const BOARD_BG = "#dadada";
const BAR_RED = "#d84a38";

/* Small "+" marks on the board. */
const Plus = ({ x, y }: { x: string; y: string }) => (
  <span
    aria-hidden="true"
    className="absolute -translate-x-1/2 -translate-y-1/2 text-neutral-500 text-[max(0.8rem,1.6vh)] font-light leading-none select-none"
    style={{ left: x, top: y }}
  >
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
  const reduceMotion = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTitleIndex((i) => (i + 1) % ROTATING_TITLES.length), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-full">
      {/* ── The whole home screen: one edge-to-edge board, no page scroll ── */}
      <div className="relative h-full overflow-hidden text-neutral-950" style={{ background: BOARD_BG }}>
          {/* "+" marks */}
          {["3.7%", "36.9%", "63.1%", "96.3%"].map((x) => (
            <Plus key={`t${x}`} x={x} y="5.4%" />
          ))}
          {["3.7%", "36.9%", "63.1%", "96.3%"].map((x) => (
            <Plus key={`b${x}`} x={x} y="36.1%" />
          ))}

          {/* WELCOME TO MY */}
          <p className="absolute top-[5.4%] left-[14%] font-wide uppercase leading-[1.05] text-[max(0.6rem,min(2.05vh,2.9vw))] [-webkit-text-stroke:0.03em_#0a0a0a]">
            Welcome
            <br />
            to my
          </p>

          {/* icon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="absolute left-[84.3%] top-[7.3%] -translate-x-1/2 -translate-y-1/2 w-[max(1.5rem,3.7vh)] h-[max(1.5rem,3.7vh)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 5v14M5 12h14" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>

          {/* resume: a small caption under the icon */}
          <a
            href="/Ananthu_Vinod_NM_Resume.pdf"
            download
            className="absolute left-[84.3%] top-[11.2%] -translate-x-1/2 font-wide uppercase text-[max(0.5rem,1.1vh)] tracking-[0.02em] text-neutral-800 whitespace-nowrap underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 z-20"
          >
            ↓ Resume
          </a>

          {/* side triangles */}
          <span
            aria-hidden="true"
            className="absolute left-[4.2%] top-[20.9%] -translate-x-1/2 -translate-y-1/2 w-[max(0.45rem,0.85vh)] h-[max(0.75rem,1.7vh)] bg-neutral-950"
            style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
          />
          <span
            aria-hidden="true"
            className="absolute left-[95.8%] top-[20.9%] -translate-x-1/2 -translate-y-1/2 w-[max(0.45rem,0.85vh)] h-[max(0.75rem,1.7vh)] bg-neutral-950"
            style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
          />

          {/* red bar: x 42% → 58%, y 5.4% → 36.2% */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            className="absolute left-[42%] w-[16%] top-[5.4%] h-[30.8%] origin-top"
            style={{ background: BAR_RED }}
          />

          {/* PORTFOLIO: solid and outlined layers waving past each other, centred at y 20.4% */}
          <div className="absolute left-0 right-0 top-[20.4%] -translate-y-1/2 flex justify-center">
            <h1 className="relative font-display font-extrabold uppercase text-[min(10.2vw,12.5vh)] leading-none tracking-tight">
              <span className="sr-only">Ananthu Vinod NM, Portfolio</span>
              <WaveWord word="Portfolio" outline reduceMotion={!!reduceMotion} />
              <WaveWord word="Portfolio" reduceMotion={!!reduceMotion} className="absolute inset-0" />
            </h1>
          </div>

          {/* captions on the "+" line */}
          <p className="absolute left-[14%] top-[35.8%] -translate-y-1/2 font-wide uppercase text-[max(0.5rem,1.1vh)] tracking-[0.02em] text-neutral-800">
            Ananthu Vinod NM
          </p>
          <div className="absolute right-[14%] top-[38.6%] sm:top-[35.8%] -translate-y-1/2 h-[max(0.9rem,1.8vh)] overflow-hidden text-right" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.p
                key={titleIndex}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="font-wide uppercase text-[max(0.5rem,1.1vh)] leading-[max(0.9rem,1.8vh)] tracking-[0.02em] text-neutral-800 whitespace-nowrap"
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
      </div>
    </section>
  );
};

export default Hero;
