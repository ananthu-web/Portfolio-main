"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HeroDeck from "./HeroDeck";
import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from "framer-motion";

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
   wordmark    x 14.0% → 85.8%, centred at y 20.4%; front capitals 4.7% of height
               (Krona One caps are 0.763 em → font 6.17% of height); drum spans 62/744
   triangles   centre y 20.9%; x 4.2% / 95.8%
   captions    centre y 35.8%; left edge 14.0%, right edge 86.0%
   Roll        full turn 6.67 s; twist ≈ 151deg across the word's width
               (0.30deg per reference pixel, right letters trailing). */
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

/* ───────────────────────── Rolling wordmark ─────────────────────────
   Each letter sits on a drum with four faces 90deg apart (solid, outline,
   solid, outline). The drum turns downward: a face comes over the top
   edge-on, opens to full height at the front and flattens away underneath.
   The twist runs evenly along the word. Each face is an arc of the drum:
   its four corners come from the twist at the letter's left and right edges,
   and the letter is mapped onto that quad with a projective matrix3d. */
const ROLL_TURN_S = 6.67;
const DEG = Math.PI / 180;
const TWIST = 151 * DEG; // phase change across the word's full width
const FACE_HALF = 48 * DEG; // the 1em face box spans 96deg of the drum
const ROLL_RHO = 1 / (2 * Math.sin(FACE_HALF)); // a face at the front shows at full size
const ROLL_START = 40 * DEG; // phase at t = 0, so the first frame matches the reference's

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
  const boxes = useRef<HTMLSpanElement | null>(null);
  /* per letter: width, height, and its left / right edge as a fraction of the word */
  const geo = useRef<{ w: number; h: number; ul: number; ur: number }[]>([]);
  useEffect(() => {
    const measure = () => {
      const total = boxes.current?.offsetWidth || 1;
      geo.current = faces.current.map((row) => {
        const box = row[0]?.parentElement as HTMLElement | null;
        const w = box?.offsetWidth ?? 0;
        const x = box?.offsetLeft ?? 0;
        return { w, h: box?.offsetHeight ?? 0, ul: x / total, ur: (x + w) / total };
      });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const apply = useCallback((t: number) => {
    const base = ROLL_START - (2 * Math.PI * t) / ROLL_TURN_S;
    const clampFront = (p: number) => Math.max(-Math.PI / 2, Math.min(Math.PI / 2, p));
    const wrap = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
    faces.current.forEach((row, i) => {
      const g = geo.current[i];
      if (!g || !g.w || !g.h) return;
      const fh = g.h; // 1em (leading-none)
      const yAt = (phi: number) => fh / 2 - ROLL_RHO * Math.sin(clampFront(phi)) * fh;
      row.forEach((el, j) => {
        if (!el) return;
        const q = (j * Math.PI) / 2;
        const L = wrap(base + TWIST * g.ul + q);
        const R = wrap(base + TWIST * g.ur + q);
        if (Math.abs(L) >= Math.PI / 2 + FACE_HALF && Math.abs(R) >= Math.PI / 2 + FACE_HALF) {
          el.style.opacity = "0";
          return;
        }
        const yTL = yAt(L + FACE_HALF);
        const yBL = yAt(L - FACE_HALF);
        const yTR = yAt(R + FACE_HALF);
        const yBR = yAt(R - FACE_HALF);
        const tall = Math.max(yBL - yTL, yBR - yTR) / fh;
        if (tall < 0.01) {
          el.style.opacity = "0";
          return;
        }
        /* letters stay solid black until nearly edge-on, like the reference's thin slivers */
        el.style.opacity = Math.min(1, Math.max(0, (tall - 0.025) / 0.06)).toFixed(3);
        el.style.transform = quadMatrix(
          g.w,
          fh,
          yTL,
          yTR,
          Math.max(yBR, yTR + 0.4),
          Math.max(yBL, yTL + 0.4)
        );
      });
    });
  }, []);

  useAnimationFrame((ms) => {
    if (!still) apply(ms / 1000);
  });
  useEffect(() => {
    if (still) apply(0);
  }, [still, apply]);

  return (
    <span ref={boxes} aria-hidden="true" className="flex">
      {word.split("").map((ch, i) => (
        <span key={i} className="relative inline-block -mx-[0.03em]">
          {/* invisible copy keeps the letter's width */}
          <span className="invisible">{ch}</span>
          {[0, 1, 2, 3].map((j) => (
            <span
              key={j}
              ref={(el) => {
                (faces.current[i] ??= [])[j] = el;
              }}
              className={`absolute inset-0 text-center origin-top-left will-change-transform ${j % 2 ? "text-transparent" : ""}`}
              style={{ opacity: 0, WebkitTextStroke: j % 2 ? "0.022em #0a0a0a" : "0.035em #0a0a0a" }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

/* Stretch the wordmark horizontally so it spans 14.0% → 85.8% of the screen. */
const useSpan = () => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [sx, setSx] = useState(1);
  useEffect(() => {
    const fit = () => {
      if (!outer.current || !inner.current) return;
      const want = outer.current.clientWidth * 0.718;
      const have = inner.current.offsetWidth;
      if (have > 0) setSx(Math.min(3, Math.max(0.4, want / have)));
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

          {/* PORTFOLIO: rolling, stretched to x 14.0% → 85.8%, centred at y 20.4% */}
          <div ref={span.outer} className="absolute left-0 right-0 top-[20.4%] -translate-y-1/2 flex justify-center">
            <h1 className="relative font-wide uppercase text-[min(6.17vh,8.75vw)] leading-none">
              <span className="sr-only">Ananthu Vinod NM, Portfolio</span>
              <span ref={span.inner} className="block" style={{ transform: `scaleX(${span.sx})` }}>
                <RollWord word="Portfolio" still={!!reduceMotion} />
              </span>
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
