"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useVelocity,
} from "framer-motion";
import { ArrowRight, Code2, Lock, Mail, X } from "lucide-react";
import About from "./About";
import Skills from "./Skills";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Contact from "./Contact";

/* ───────────────────────── Card data ───────────────────────── */

type Theme = "red" | "light" | "dark" | "photo";

type CardDef = {
  id: string;
  label: string; // accessible name
  theme: Theme;
  face: ReactNode;
  title: string;
  kicker: string;
  body: ReactNode;
  /** a whole page section: shorter header, the section brings its own layout */
  section?: boolean;
  /** optional jump to another card from inside this one */
  link?: { id: string; label: string };
};

const themeBg: Record<Theme, string> = {
  red: "bg-primary text-neutral-950",
  light: "bg-neutral-100 text-neutral-950",
  dark: "bg-neutral-950 text-white",
  photo: "bg-neutral-900 text-white",
};

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => (
      <li key={t} className="px-3 py-1 rounded-full border border-border text-xs text-foreground">
        {t}
      </li>
    ))}
  </ul>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5 text-muted-foreground leading-relaxed">
    {items.map((t) => (
      <li key={t} className="flex gap-3">
        <span aria-hidden="true" className="text-primary">—</span>
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

const ProjectBody = ({
  description,
  features,
  tech,
  links,
  note,
}: {
  description: string;
  features: string[];
  tech: string[];
  links?: ReactNode;
  note?: ReactNode;
}) => (
  <div className="space-y-8">
    <p className="text-lg text-foreground/90 leading-relaxed max-w-3xl">{description}</p>
    <div className="space-y-3">
      <p className="label-spaced text-xs">· Highlights</p>
      <Bullets items={features} />
    </div>
    <div className="space-y-3">
      <p className="label-spaced text-xs">· Stack</p>
      <Chips items={tech} />
    </div>
    {links && <div className="flex flex-wrap gap-3">{links}</div>}
    {note}
  </div>
);

const DECK: CardDef[] = [
  {
    id: "stats",
    label: "Open: numbers",
    theme: "dark",
    title: "By the numbers",
    kicker: "Production",
    link: { id: "about", label: "About me & experience" },
    face: (
      <div className="w-full h-full p-3 flex flex-col justify-end bg-neutral-800 text-white">
        <span className="font-display text-3xl font-extrabold leading-none text-primary">416</span>
        <span className="text-[0.55rem] uppercase tracking-widest text-white/70 mt-1">passing tests</span>
      </div>
    ),
    body: (
      <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-border divide-x divide-border">
        {[
          ["8,000+", "students managed"],
          ["416", "passing API tests"],
          ["2", "production ERPs"],
          ["183", "REST endpoints"],
        ].map(([v, l]) => (
          <div key={l} className="px-4 py-8 text-center">
            <dt className="sr-only">{l}</dt>
            <dd className="font-display text-4xl md:text-5xl font-extrabold text-primary">{v}</dd>
            <p aria-hidden="true" className="label-spaced text-[0.65rem] mt-2">{l}</p>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "skills",
    label: "Open: skills",
    theme: "red",
    title: "Full Stack",
    kicker: "Skills",
    section: true,
    face: (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-primary text-neutral-950">
        <span className="absolute top-3 w-1.5 h-1.5 rounded-full bg-neutral-950" />
        <Code2 className="w-16 h-16" strokeWidth={2.5} />
        <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.25em]">Full Stack</span>
      </div>
    ),
    body: <Skills embedded />,
  },
  {
    id: "about",
    label: "Open: about me",
    theme: "photo",
    title: "Ananthu Vinod NM",
    kicker: "About me",
    section: true,
    face: (
      <div className="relative w-full h-full bg-neutral-900">
        <img src="/images/ananthu-card.jpg" alt="" className="w-full h-full object-cover grayscale contrast-125" />
        <span className="absolute top-2 right-2 font-display text-[0.5rem] font-bold leading-tight text-white/80 text-right">
          AVN
          <br />
          2026
        </span>
      </div>
    ),
    body: <About embedded />,
  },
  {
    id: "nexus",
    label: "Open: D-AIDE Nexus project",
    theme: "dark",
    title: "D-AIDE Nexus",
    kicker: "Production · Private",
    link: { id: "works", label: "All work" },
    face: (
      <div className="w-full h-full p-3 flex flex-col bg-neutral-950 text-white border border-white/10">
        <span className="font-display text-[0.55rem] uppercase tracking-[0.3em] text-white/60">D-AIDE</span>
        <span className="font-display text-lg font-extrabold uppercase leading-none mt-1">Nexus</span>
        <div className="mt-auto grid grid-cols-6 gap-0.5">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className={`aspect-square ${i % 5 === 0 ? "bg-primary" : "bg-white/20"}`} />
          ))}
        </div>
      </div>
    ),
    body: (
      <ProjectBody
        description="Learning Support Centre ERP. A TypeScript monorepo that automates admissions, documents, fees and university processing."
        features={[
          "76 tables, 183 REST endpoints and 3 roles",
          "416 passing API tests (Vitest, Supertest)",
          "Razorpay payments with webhook verification, safe refunds and an append-only ledger",
          "Bank reconciliation from PDF, Excel and CSV statements, matched by UTR and amount",
          "Receipt OCR pipeline that read 34 of 34 test receipts correctly",
        ]}
        tech={["Next.js", "TypeScript", "PostgreSQL", "BullMQ", "Razorpay"]}
        note={
          <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Lock size={14} aria-hidden="true" /> Private company project, no public links.
          </p>
        }
      />
    ),
  },
  {
    id: "obsera",
    label: "Open: Obsera project",
    theme: "light",
    title: "Obsera",
    kicker: "Production · Google Play",
    link: { id: "works", label: "All work" },
    face: (
      <div className="w-full h-full p-3 flex flex-col bg-neutral-100 text-neutral-950">
        <span className="text-lg leading-none self-end">✦</span>
        <span className="mt-auto font-display text-[0.55rem] font-semibold">ERP</span>
        <span className="font-display text-xl font-extrabold uppercase leading-none">Obsera</span>
        <span className="mt-2 h-px bg-neutral-400" />
        <span className="mt-1 text-[0.5rem] uppercase tracking-widest text-neutral-500">Web · Android</span>
      </div>
    ),
    body: (
      <ProjectBody
        description="HR, CRM and accounting ERP for web and Android, built as a 3-app system across five subsidiary brands."
        features={[
          "55 data models, about 100 endpoints and 6 roles",
          "Manages 8,000+ students in production",
          "Double-entry accounting with financial reports, a 13-week cash forecast and risk alerts",
          "Migrated about 6,000 legacy student records with a custom importer",
          "Android app on Google Play with GPS geo-fenced attendance and push notifications",
        ]}
        tech={["React 19", "React Native", "Node.js", "Express", "PostgreSQL"]}
      />
    ),
  },
  {
    id: "services",
    label: "Open: services",
    theme: "light",
    title: "Services",
    kicker: "What I do",
    section: true,
    face: (
      <div className="w-full h-full p-3 flex flex-col bg-neutral-100 text-neutral-950">
        <span className="font-display text-4xl font-extrabold leading-none text-neutral-950/15 self-end">03</span>
        <span className="mt-auto font-display text-[0.55rem] font-semibold uppercase tracking-[0.25em]">What I do</span>
        <span className="font-display text-lg font-extrabold uppercase leading-none">Services</span>
        <span className="mt-2 h-1 w-8 bg-primary" />
      </div>
    ),
    body: <Services embedded />,
  },
  {
    id: "works",
    label: "Open: selected works",
    theme: "dark",
    title: "Selected Works",
    kicker: "Projects",
    section: true,
    face: (
      <div className="relative w-full h-full bg-neutral-900">
        <img src="/images/expensetrack.png" alt="" className="w-full h-full object-cover object-left-top opacity-70" />
        <span className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
          <span className="block font-display text-[0.55rem] uppercase tracking-[0.25em] text-primary">Projects</span>
          <span className="block font-display text-lg font-extrabold uppercase leading-none text-white">Works</span>
        </span>
      </div>
    ),
    body: <Portfolio embedded />,
  },
  {
    id: "contact",
    label: "Open: contact",
    theme: "red",
    title: "Let's Talk",
    kicker: "Contact",
    section: true,
    face: (
      <div className="w-full h-full p-3 flex flex-col bg-primary text-neutral-950">
        <Mail className="w-6 h-6" />
        <span className="mt-auto font-display text-lg font-extrabold uppercase leading-none">
          Let&apos;s
          <br />
          Talk
        </span>
        <span className="mt-2 h-1 w-8 bg-neutral-950" />
      </div>
    ),
    body: <Contact embedded />,
  },
];

/* ───────────────────────── Geometry ───────────────────────── */

/* Measured from reference-video.mp4 (696 × 744, 60 fps), as fractions of the
   screen height (the reference is 744 px tall):
   - the wheel is flat (no perspective): every card is the same size, 161 × 230
     (0.70 shape, 30.9% of the height), rotated by its angle on the wheel;
   - cards sit 30deg apart on a radius of 288 px (38.7%); the top card's centre
     is at 63.4%, so the wheel's centre is at 102.1%, just below the screen;
   - each card overlaps the one to its left;
   - soft shadows fall inward onto the dial, darkening its rim;
   - the dashed ring (r 135 = 0.47 R) and the "PORTFOLIO" text ring (r 94 =
     0.33 R) turn with the wheel, and so does "▲ ME", which always points at
     the photo card.
   Numbers below are unscaled "card" units; the wheel is scaled to the board. */
const CARD_W = 144;
const CARD_H = 206; // 0.70 shape
const SLOTS = 12; // 30deg apart
const SPACING = 360 / SLOTS;
const RADIUS = Math.round((288 / 161) * CARD_W); // 258: 1.79 card widths
const RING_R = Math.round(0.468 * RADIUS); // dashed ring, "▲" on it
const TEXT_R = Math.round(0.326 * RADIUS); // PORTFOLIO text ring
/* slots 0-7 hold the deck; slots 10 and 11 (left of slot 0) show cards 6 and 7
   so the eight slots that come into view (10, 11, 0 ... 5) are all different;
   slots 6-9 stay below the screen and are hidden copies */
const cardAt = (slot: number) => DECK[slot < DECK.length ? slot : slot - 4];
const isHiddenCopy = (slot: number) => slot >= 6 && slot <= 9;
/* stacking: each card covers the one to its left (the break is at slot 8,
   straight down, out of view) */
const stackAt = (slot: number) => (slot - 8 + SLOTS) % SLOTS;
const ME_SLOT = 2; // "▲ ME" points at the photo card
/* Card shadow, fitted to the reference by sampling it at the same points
   (above the cards, on the card beneath, in the V gaps, on the dial's rim):
   a soft shadow falling inward plus one cast sideways onto the card beneath
   (each card covers its left neighbour); negative spread keeps both from
   creeping above the cards, which the reference keeps light. */
const CARD_SHADOW = "0 20px 30px -8px rgba(0,0,0,0.5), -18px 6px 30px -8px rgba(0,0,0,0.5)";

/* The reference is a pendulum with a 5.0 s cycle (measured frame by frame):
   swing one card in 1.7 s with a strong ease-in-out (ease-in-out quart: a slow
   start, ~60% of the travel in the middle 0.3 s, a long soft landing), hold
   0.6 s, swing back the same way, hold 0.95 s.
   Rest: "about" (the photo) in the centre with the red "skills" card on its
   left; swing: the red card comes to the centre. */
const REST = -2 * SPACING;
const SWUNG = -1 * SPACING;
const SWING_S = 1.7;
const SWING_EASE = [0.76, 0, 0.24, 1] as const;
const HOLD_AFTER_SWING_MS = 600;
const HOLD_AFTER_RETURN_MS = 950;
/* Motion blur, like the reference's render: at the fastest point of a swing
   its card edges widen from ~2 px to ~4 px, a streak about one frame's travel
   long. Each card is blurred only along its own direction of travel, with a
   strength that follows the wheel's speed (0 at rest). */
const BLUR_PER_PX_PER_FRAME = 0.38; // Gaussian sd per px moved per 60 fps frame
const BLUR_ACROSS = 0.36; // a little softening across the direction of travel too
const BLUR_MAX = 3;

/* Fit the wheel to the board: same proportions as the reference. */
const useBoard = (ref: RefObject<HTMLElement>) => {
  const [size, setSize] = useState({ w: 1440, h: 900 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  const cardW = Math.min(0.2163 * size.h, 0.4 * size.w); // on-screen card width (161 / 744)
  const scale = cardW / CARD_W;
  const cardCentre = 0.6337 * size.h; // 471.5 / 744
  return { scale, wheelTop: cardCentre + RADIUS * scale };
};

const normalize = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

type Opened = { card: CardDef; rect: { x: number; y: number; w: number; h: number; rotate: number } };

/* ───────────────────────── Wheel ───────────────────────── */

export const HeroDeck = () => {
  const reduceMotion = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const { scale, wheelTop } = useBoard(boardRef);
  const [swung, setSwung] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [opened, setOpened] = useState<Opened | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const paused = hovering || !!opened || !!reduceMotion;

  /* pendulum: hold, swing, hold, swing back */
  const started = useRef(false);
  useEffect(() => {
    if (paused) return;
    const hold = swung ? HOLD_AFTER_SWING_MS : HOLD_AFTER_RETURN_MS;
    const wait = started.current ? SWING_S * 1000 + hold : hold;
    started.current = true;
    const t = setTimeout(() => setSwung((v) => !v), wait);
    return () => clearTimeout(t);
  }, [paused, swung]);

  const wheelRotate = swung ? SWUNG : REST;

  /* the wheel's angle is a motion value so its speed can drive the blur */
  const rot = useMotionValue(REST);
  useEffect(() => {
    const controls = animate(rot, wheelRotate, { duration: SWING_S, ease: SWING_EASE });
    return () => controls.stop();
  }, [rot, wheelRotate]);
  const spin = useVelocity(rot); // deg / s
  const wheelRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  useMotionValueEvent(spin, "change", (v) => {
    // px moved per frame at the card centres, in the wheel's own (unscaled) units
    const perFrame = (Math.abs(v) * Math.PI * RADIUS) / 180 / 60;
    const sd = Math.min(BLUR_MAX, perFrame * BLUR_PER_PX_PER_FRAME);
    const wheel = wheelRef.current;
    if (!wheel) return;
    if (sd > 0.12) {
      blurRef.current?.setAttribute("stdDeviation", `${sd.toFixed(2)} ${(sd * BLUR_ACROSS).toFixed(2)}`);
      if (!wheel.hasAttribute("data-moving")) wheel.setAttribute("data-moving", "");
    } else if (wheel.hasAttribute("data-moving")) {
      wheel.removeAttribute("data-moving");
    }
  });

  const open = (card: CardDef, slot: number, el: HTMLButtonElement) => {
    const r = el.getBoundingClientRect();
    const w = CARD_W * scale;
    const h = CARD_H * scale;
    triggerRef.current = el;
    setOpened({
      card,
      rect: {
        x: r.left + r.width / 2 - w / 2,
        y: r.top + r.height / 2 - h / 2,
        w,
        h,
        rotate: normalize(slot * SPACING + rot.get()),
      },
    });
  };

  const close = useCallback(() => {
    setOpened(null);
    // give focus back to the card that opened the view
    setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  /* open a card by id, from another card's link */
  const openRef = useRef(open);
  openRef.current = open;
  const openById = useCallback((id: string) => {
    const el = document.querySelector<HTMLButtonElement>(`button[data-card="${id}"][tabindex="0"]`);
    const card = DECK.find((c) => c.id === id);
    if (!el || !card) return;
    openRef.current(card, Number(el.dataset.slot), el);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (opened) {
        setOpened(null);
        setTimeout(() => openById(id), 750);
      } else openById(id);
    };
    window.addEventListener("open-card", onOpen);
    return () => window.removeEventListener("open-card", onOpen);
  }, [opened, openById]);

  return (
    <>
      {/* measures the board so the wheel keeps the reference's proportions */}
      <div ref={boardRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />

      {/* directional blur used while the wheel turns (see BLUR_*) */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="wheel-blur" x="-30%" y="-25%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur ref={blurRef} stdDeviation="0 0" />
        </filter>
      </svg>

      {/* Wheel: a flat wheel turning around a point just below the board */}
      <div
        ref={wheelRef}
        className="wheel absolute left-1/2 w-0 h-0 z-0"
        style={{ top: wheelTop, transform: `scale(${scale})` }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        <motion.div className="absolute left-0 top-0 w-0 h-0" style={{ rotate: rot }}>
          {/* dial: dashed ring and PORTFOLIO text ring (they turn with the wheel) */}
          <svg
            aria-hidden="true"
            className="absolute overflow-visible text-neutral-500"
            width={RADIUS * 2}
            height={RADIUS * 2}
            viewBox={`${-RADIUS} ${-RADIUS} ${RADIUS * 2} ${RADIUS * 2}`}
            style={{ left: -RADIUS, top: -RADIUS }}
          >
            <defs>
              <path
                id="disc-text"
                d={`M ${-TEXT_R} 0 A ${TEXT_R} ${TEXT_R} 0 1 1 ${TEXT_R} 0 A ${TEXT_R} ${TEXT_R} 0 1 1 ${-TEXT_R} 0`}
              />
            </defs>
            <circle r={RING_R} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6.5" />
            <text fontSize="7.8" letterSpacing="2.6" fill="currentColor" className="font-wide uppercase">
              <textPath href="#disc-text">
                Portfolio · Portfolio · Portfolio · Portfolio · Portfolio · Portfolio ·
              </textPath>
            </text>
          </svg>

          {/* "▲ ME": on the dashed ring, pointing at the photo card */}
          <div
            aria-hidden="true"
            className="wheel-blur-target absolute left-0 top-0 w-0 h-0"
            style={{ transform: `rotate(${ME_SLOT * SPACING}deg) translateY(-${RING_R}px)` }}
          >
            <span className="absolute left-0 bottom-0 -translate-x-1/2 block w-0 h-0 border-x-[5px] border-x-transparent border-b-[7px] border-b-neutral-950" />
            <span className="absolute left-0 top-[4px] -translate-x-1/2 font-wide text-[11.5px] leading-none uppercase text-neutral-950 [-webkit-text-stroke:0.035em_#0a0a0a]">
              Me
            </span>
          </div>

          {/* cards */}
          {Array.from({ length: SLOTS }).map((_, slot) => {
            const card = cardAt(slot);
            const hidden = isHiddenCopy(slot);
            const isOpen = opened?.card.id === card.id;
            return (
              <div
                key={slot}
                className="absolute"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  left: -CARD_W / 2,
                  top: -CARD_H / 2,
                  zIndex: stackAt(slot),
                  transform: `rotate(${slot * SPACING}deg) translateY(-${RADIUS}px)`,
                }}
              >
                <motion.button
                  type="button"
                  aria-label={card.label}
                  data-card={card.id}
                  data-slot={slot}
                  aria-hidden={hidden || undefined}
                  tabIndex={hidden ? -1 : 0}
                  onClick={(e) => open(card, slot, e.currentTarget)}
                  style={{ boxShadow: CARD_SHADOW }}
                  whileHover={reduceMotion ? undefined : { y: -12, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className={`wheel-blur-target relative block w-full h-full rounded-[9px] overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary transition-opacity ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {card.face}
                </motion.button>
              </div>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>{opened && (
          <CardView
            key={opened.card.id}
            opened={opened}
            onClose={close}
            onNavigate={(id) => window.dispatchEvent(new CustomEvent("open-card", { detail: id }))}
          />
        )}</AnimatePresence>
    </>
  );
};

/* ───────────────────── Full-screen view ───────────────────── */

const CardView = ({
  opened,
  onClose,
  onNavigate,
}: {
  opened: Opened;
  onClose: () => void;
  onNavigate: (id: string) => void;
}) => {
  const { card, rect } = opened;
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const [vw, setVw] = useState(0);
  const [vh, setVh] = useState(0);

  useEffect(() => {
    setVw(window.innerWidth);
    setVh(window.innerHeight);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const from = { left: rect.x, top: rect.y, width: rect.w, height: rect.h, rotate: rect.rotate, borderRadius: 12 };
  const to = { left: 0, top: 0, width: vw || "100vw", height: vh || "100vh", rotate: 0, borderRadius: 0 };
  const ease = [0.76, 0, 0.24, 1] as const;

  return (
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-labelledby={`card-${card.id}-title`}>
      {/* dim backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.25 } }}
        onClick={onClose}
      />

      {/* the card itself, flying from its slot to full screen */}
      <motion.div
        className={`absolute overflow-hidden ${themeBg[card.theme]}`}
        initial={reduceMotion ? { ...to, opacity: 0 } : from}
        animate={{ ...to, opacity: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { ...from, transition: { duration: 0.6, ease, delay: 0.15 } }}
        transition={{ duration: 0.75, ease }}
      >
        <div className="h-full overflow-y-auto overscroll-contain">
          {/* header band in the card's own colours */}
          <div
            className={`relative flex flex-col justify-end px-6 md:px-16 pb-10 pt-24 overflow-hidden ${
              card.section ? "min-h-[34vh]" : "min-h-[42vh]"
            }`}
          >
            {card.theme === "photo" && (
              <img
                src="/images/ananthu-card.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-[center_28%] grayscale opacity-40"
              />
            )}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.3em] opacity-80">{card.kicker}</p>
              <h2
                id={`card-${card.id}-title`}
                className="font-display font-extrabold uppercase leading-[0.9] text-5xl sm:text-7xl lg:text-8xl mt-3"
              >
                {card.title}
              </h2>
            </motion.div>
          </div>

          {/* content panel slides up over the card */}
          <motion.div
            className="relative bg-background text-foreground rounded-t-3xl px-6 md:px-16 py-12 min-h-[58vh]"
            initial={{ y: "40%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "20%", opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.6, delay: 0.5, ease }}
          >
            <div className={card.section ? "max-w-7xl mx-auto" : "max-w-5xl"}>{card.body}</div>
            {card.link && (
              <button
                onClick={() => onNavigate(card.link!.id)}
                className="mt-12 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-primary hover:gap-4 transition-all"
              >
                {card.link.label} <ArrowRight size={16} />
              </button>
            )}
          </motion.div>
        </div>

        <motion.button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          transition={{ delay: 0.6 }}
          className="absolute top-5 right-5 md:top-8 md:right-8 w-12 h-12 rounded-full bg-background text-foreground flex items-center justify-center border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <X size={20} />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default HeroDeck;
