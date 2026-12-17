"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

/* The PORTFOLIO wordmark rolls, measured from the reference recordings:
   - Each letter sits on a drum with four faces 90deg apart (solid, outline,
     solid, outline). The drum turns downward: a face comes over the top
     edge-on, opens to full height at the front and flattens away underneath.
     One full turn takes 6.4 s (solid returns every 3.2 s).
   - The twist runs evenly along the whole word, ~18deg per letter (~145deg
     end to end): the rows slope across the word and letters taper where
     their band turns.
   - Letters fill ~85% of their band, so the two stacked rows read cleanly;
     both rows together are ~1.67 letter-heights.
   Each face is an arc of the drum: its four corners are computed from the
   twist at the letter's left and right edges and the letter is mapped onto
   that quad with a projective matrix3d, every frame. */
const ROLL_TURN_S = 6.4;
const ROLL_RHO = 0.6; // drum radius, em (2 x 0.6em ≈ 1.67 cap heights)
const DEG = Math.PI / 180;
/* the 1em face box spans more than 90deg so the ~0.72em capitals fill ~85% of
   their quarter of the drum */
const FACE_HALF = 53 * DEG;
const rollPhase = (x: number) => 18 * DEG * (x - 4);

/* Projective map of a w x h box onto the quad with straight vertical sides
   (0,yTL) (w,yTR) (w,yBR) (0,yBL), as a CSS matrix3d (transform-origin 0 0). */
const quadMatrix = (w: number, h: number, yTL: number, yTR: number, yBR: number, yBL: number) => {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = [0, yTL, w, yTR, w, yBR, 0, yBL];
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const k = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3, f = y0;
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.map((v) => +v.toFixed(6)).join(",")})`;
};

const RollWord = ({ word, still }: { word: string; still: boolean }) => {
  const faces = useRef<(HTMLSpanElement | null)[][]>([]);
  const sizes = useRef<[number, number][]>([]); // each letter's box, measured on resize only
  useEffect(() => {
    const measure = () => {
      sizes.current = faces.current.map((row) => [row[0]?.offsetWidth ?? 0, row[0]?.offsetHeight ?? 0]);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const letters = word.split("");

  const apply = useCallback(
    (t: number) => {
      const base = (-2 * Math.PI * t) / ROLL_TURN_S;
      /* y (in em, from the drum axis) of a point at drum angle phi,
         squashed onto the visible front half */
      const yAt = (phi: number) => -ROLL_RHO * Math.sin(Math.max(-Math.PI / 2, Math.min(Math.PI / 2, phi)));
      faces.current.forEach((row, i) => {
        const pl = rollPhase(i - 0.5); // twist at the letter's left edge
        const pr = rollPhase(i + 0.5); // and at its right edge
        row.forEach((el, j) => {
          if (!el) return;
          const q = (j * Math.PI) / 2;
          const tl = base + pl + q;
          const tr = base + pr + q;
          /* a face covers [theta - FACE_HALF, theta + FACE_HALF]; hidden once wholly behind */
          const seenL = Math.abs(Math.atan2(Math.sin(tl), Math.cos(tl))) < Math.PI / 2 + FACE_HALF;
          const seenR = Math.abs(Math.atan2(Math.sin(tr), Math.cos(tr))) < Math.PI / 2 + FACE_HALF;
          if (!seenL && !seenR) {
            el.style.opacity = "0";
            return;
          }
          const size = sizes.current[i];
          const w = size?.[0] ?? 0;
          const fh = size?.[1] ?? 0; // = 1em (leading-none)
          if (!w || !fh) return;
          const wrap = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
          const L = wrap(tl);
          const R = wrap(tr);
          /* corner heights in px, relative to the face box (centre = fh / 2) */
          const yTL = fh / 2 + yAt(L + FACE_HALF) * fh;
          const yBL = fh / 2 + yAt(L - FACE_HALF) * fh;
          const yTR = fh / 2 + yAt(R + FACE_HALF) * fh;
          const yBR = fh / 2 + yAt(R - FACE_HALF) * fh;
          if (yBL - yTL < 0.4 && yBR - yTR < 0.4) {
            el.style.opacity = "0";
            return;
          }
          /* fade letters as they flatten over the top / under the bottom, so
             thin slivers don't clutter the two readable rows */
          const tall = Math.max(yBL - yTL, yBR - yTR) / fh; // 1 = full height
          el.style.opacity = String(Math.min(1, Math.max(0, (tall - 0.12) / 0.3)).toFixed(3));
          el.style.transform = quadMatrix(w, fh, yTL, yTR, yBR + (yBR - yTR < 0.4 ? 0.4 : 0), yBL + (yBL - yTL < 0.4 ? 0.4 : 0));
        });
      });
    },
    []
  );

  useAnimationFrame((ms) => {
    if (!still) apply(ms / 1000);
  });
  useEffect(() => {
    if (still) apply(0);
  }, [still, apply]);

  return (
    <span aria-hidden="true" className="flex">
      {letters.map((ch, i) => (
        <span key={i} className="relative inline-block mx-[0.035em]">
          {/* invisible copy keeps the letter's width */}
          <span className="invisible">{ch}</span>
          {[0, 1, 2, 3].map((j) => (
            <span
              key={j}
              ref={(el) => {
                (faces.current[i] ??= [])[j] = el;
              }}
              className={`absolute inset-0 text-center origin-top-left will-change-transform ${j % 2 ? "text-transparent" : ""}`}
              style={{ opacity: 0, WebkitTextStroke: j % 2 ? "0.02em #0a0a0a" : "0.035em #0a0a0a" }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

/* Stretch the wordmark horizontally so it spans 14% → 86% of the board. */
const useSpan = () => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [sx, setSx] = useState(1.25);
  useEffect(() => {
    const fit = () => {
      if (!outer.current || !inner.current) return;
      const want = outer.current.clientWidth * 0.72;
      const have = inner.current.offsetWidth;
      if (have > 0) setSx(Math.min(2.2, Math.max(1, want / have)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (outer.current) ro.observe(outer.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);
  return { outer, inner, sx };
};

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const span = useSpan();
  const [titleIndex, setTitleIndex] = useState(0);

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

          {/* red bar: 16% of the width, about twice as tall as wide */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            style={{ x: "-50%" }}
            className="absolute left-1/2 top-[5.4%] h-[30.6%] w-[min(16vw,19.5vh)] bg-primary origin-top"
          />

          {/* PORTFOLIO wordmark: rolling, stretched to the 14% / 86% columns */}
          <div ref={span.outer} className="absolute left-0 right-0 top-[20.5%] -translate-y-1/2 flex justify-center">
            <h1 className="relative font-wide uppercase text-[min(6.4vw,11.5vh)] leading-none">
              <span className="sr-only">Ananthu Vinod NM, Portfolio</span>
              <span
                ref={span.inner}
                className="block"
                style={{ transform: `scaleX(${span.sx})` }}
              >
                <RollWord word="Portfolio" still={!!reduceMotion} />
              </span>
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
