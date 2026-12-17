"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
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
  /** short label under the card on the dial ("▲ ME") */
  wheelLabel: string;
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
    wheelLabel: "Stats",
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
    wheelLabel: "Stack",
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
    wheelLabel: "Me",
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
    wheelLabel: "Nexus",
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
    wheelLabel: "Obsera",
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
    wheelLabel: "Hire",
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
    wheelLabel: "Work",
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
    wheelLabel: "Talk",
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

/* A fanned deck where the card at the top lifts out. Desktop design, in px
   (900 px-tall screen; everything scales with the card width):
   - cards 240 × 320 (0.75 : 1), 22 px corners, 28deg apart
   - the dome: radius 380 on the shared pivot, 152 px of it above the screen's
     bottom edge (pivot 228 px below the screen), behind every card
   - resting cards sit with their bottom edges 18 px outside the rim; within
     one step of the top a card lifts out along its own radius, up to 38 px
     further out and 3.5% larger (smoothstep on its angle to the top), so the
     incoming card rises out of the fan as the outgoing one sinks back
   - a "▲ LABEL" spoke just inside the rim under every card, and the
     "• PORTFOLIO •" track with ~28 px of clear space below the labels
   The card faces are laid out at 144 px wide, so lengths are design px × U. */
const U = 144 / 240;
const CARD_W = 144;
const CARD_H = 192; // 0.75 : 1
const CARD_RADIUS = 22 * U;
const SPACING = 28; // degrees between neighbouring cards
const DISC_R = 380 * U; // the dome
const DOME_SHOWING = 152 * U;
const REST_R = DISC_R + 18 * U + CARD_H / 2; // centre radius of a resting card
const LIFT = 38 * U; // how far the card at the top lifts out
const LIFT_SCALE = 0.035;
const LABEL_R = DISC_R - 8 * U; // "▲" tip, just inside the rim
const TEXT_R = DISC_R - 68 * U; // "• PORTFOLIO •" baseline: ~28 px below the labels
const RADIUS = REST_R + LIFT + CARD_H / 2; // outermost extent, for sizing the dial svg
const RING_TEXT = "• PORTFOLIO ".repeat(12);
/* each card's lift, layering and shadow from its live angle to the top */
const smooth = (t: number) => t * t * (3 - 2 * t);
const SHADOW_REST = [12, 28, 0.12]; // y, blur, alpha
const SHADOW_TOP = [26, 56, 0.2];
const cardStyle = (pos: number, angle: number) => {
  const d = normalize(pos * SPACING + angle);
  const ad = Math.abs(d);
  const f = smooth(Math.max(0, 1 - ad / SPACING));
  const mix = (i: number) => SHADOW_REST[i] + (SHADOW_TOP[i] - SHADOW_REST[i]) * f;
  return {
    transform: `rotate(${d.toFixed(3)}deg) translateY(${(-(REST_R + f * LIFT)).toFixed(2)}px) scale(${(1 + f * LIFT_SCALE).toFixed(4)})`,
    zIndex: String(100 - Math.round(ad * 10)),
    shadow: `0 ${mix(0).toFixed(1)}px ${mix(1).toFixed(1)}px rgba(0,0,0,${mix(2).toFixed(3)})`,
  };
};
const applyCard = (el: HTMLDivElement, pos: number, angle: number) => {
  const c = cardStyle(pos, angle);
  el.style.transform = c.transform;
  el.style.zIndex = c.zIndex;
  const b = el.firstElementChild as HTMLElement | null;
  if (b && b.style.boxShadow !== c.shadow) b.style.boxShadow = c.shadow;
};
const N = DECK.length;
const mod = (k: number) => ((k % N) + N) % N;
/* The wheel is endless: position k on the wheel (any integer, angle k × 28deg)
   shows card k mod 8. Only the positions near the top are rendered, so it
   loops forever in both directions with no reset. */
const WINDOW = 6; // positions rendered either side (±168deg, below the screen)

/* The reference is a pendulum with a 5.0 s cycle (measured frame by frame):
   swing one card in 1.7 s with a strong ease-in-out (ease-in-out quart: a slow
   start, ~60% of the travel in the middle 0.3 s, a long soft landing), hold
   0.6 s, swing back the same way, hold 0.95 s.
   Rest: "about" (the photo) in the centre with the red "skills" card on its
   left; swing: the red card comes to the centre. */
const REST = 2; // "about" (the photo) at the top
const SWUNG = 1; // the red "skills" card at the top
const SWING_S = 1.7;
const SWING_EASE = [0.76, 0, 0.24, 1] as const;
const HOLD_AFTER_SWING_MS = 600;
const HOLD_AFTER_RETURN_MS = 950;
/* Steps the visitor makes: one card per gesture, easing in and out. The swing above only plays until the first
   gesture, like the reference's idle loop. */
const STEP_S = 0.9;
/* front-loaded: quick to get going, peak speed ~40% in, then a long, velvety
   settle; no overshoot */
const STEP_EASE = [0.72, 0, 0.18, 1] as const;
const SWIPE_PX = 30; // a drag at least this far steps one card
const COOLDOWN_MS = 550; // ignore repeat triggers early in a step; allow chaining after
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
  // card width: 240 px on a 900 px-tall desktop, smaller on narrow screens,
  // and never so big that the lifted top card rises above 40% of the height
  const fan = (DOME_SHOWING + 18 * U + LIFT + CARD_H) / U; // design px, screen bottom to lifted card top
  const cardPx = Math.min((240 * size.h) / 900, 0.45 * size.w, (0.6 * size.h * 240) / fan);
  const scale = cardPx / CARD_W;
  return { scale, wheelTop: size.h + (DISC_R - DOME_SHOWING) * scale };
};

const normalize = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

type Opened = { card: CardDef; pos: number; rect: { x: number; y: number; w: number; h: number; rotate: number } };

/* ───────────────────────── Wheel ───────────────────────── */

export const HeroDeck = () => {
  const reduceMotion = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const { scale, wheelTop } = useBoard(boardRef);
  const [index, setIndex] = useState(REST); // the position at the top
  const [interacted, setInteracted] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [opened, setOpened] = useState<Opened | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const indexRef = useRef(index);
  indexRef.current = index;
  const openedRef = useRef(opened);
  openedRef.current = opened;

  /* the wheel's angle: animated on one element, as a transform only */
  const rot = useMotionValue(-REST * SPACING);
  /* every frame, straight on the elements (no re-render): each card's
     angle, lift, scale, layering and shadow from its live angle to the top */
  const cardEls = useRef(new Map<number, HTMLDivElement>());
  const layer = useCallback((angle: number) => {
    cardEls.current.forEach((el, pos) => applyCard(el, pos, angle));
  }, []);
  useMotionValueEvent(rot, "change", layer);
  const byUser = useRef(false);
  const spinning = useRef<{ stop: () => void } | null>(null);
  const [settle, setSettle] = useState(0); // bumped to re-settle on the same card after a drag
  useEffect(() => {
    const t = reduceMotion
      ? { duration: 0.01 }
      : byUser.current
        ? { duration: STEP_S, ease: STEP_EASE }
        : { duration: SWING_S, ease: SWING_EASE };
    const controls = animate(rot, -index * SPACING, t);
    spinning.current = controls;
    return () => controls.stop();
  }, [rot, index, reduceMotion, settle]);

  /* intro swing, like the reference: hold, swing one card, hold, swing back
     — once, as a hint that the cards move. Then it waits for the visitor. */
  const [introDone, setIntroDone] = useState(false);
  const paused = hovering || !!opened || !!reduceMotion || interacted || introDone;
  const started = useRef(false);
  useEffect(() => {
    if (paused) return;
    const swung = index === SWUNG;
    if (!swung && started.current) {
      setIntroDone(true); // back at rest after one swing
      return;
    }
    const hold = swung ? HOLD_AFTER_SWING_MS : HOLD_AFTER_RETURN_MS;
    const wait = started.current ? SWING_S * 1000 + hold : hold;
    started.current = true;
    const t = setTimeout(() => setIndex(swung ? REST : SWUNG), wait);
    return () => clearTimeout(t);
  }, [paused, index]);

  /* every step the visitor makes goes through here */
  const lastStepAt = useRef(0);
  const goTo = useCallback((k: number, force = false) => {
    const now = performance.now();
    if (!force && now - lastStepAt.current < COOLDOWN_MS) return;
    lastStepAt.current = now;
    byUser.current = true;
    setInteracted(true);
    setIndex(k);
  }, []);
  const step = useCallback((d: number) => goTo(indexRef.current + d), [goTo]);

  const wheelRef = useRef<HTMLDivElement>(null);

  const open = (pos: number, el: HTMLButtonElement) => {
    const r = el.getBoundingClientRect();
    const w = CARD_W * scale;
    const h = CARD_H * scale;
    triggerRef.current = el;
    setOpened({
      card: DECK[mod(pos)],
      pos,
      rect: {
        x: r.left + r.width / 2 - w / 2,
        y: r.top + r.height / 2 - h / 2,
        w,
        h,
        rotate: normalize(pos * SPACING + rot.get()),
      },
    });
  };
  const openRef = useRef(open);
  openRef.current = open;

  const close = useCallback(() => {
    setOpened(null);
    // give focus back to the card that opened the view
    setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  const cardAt = (pos: number) => document.querySelector<HTMLButtonElement>(`button[data-pos="${pos}"]`);

  /* open a card by id (from another card's link): turn it to the top first */
  const openById = useCallback(
    (id: string) => {
      const n = DECK.findIndex((c) => c.id === id);
      if (n < 0) return;
      const cur = indexRef.current;
      let k = cur + mod(n - cur);
      if (k - cur > N / 2) k -= N;
      if (k === cur) {
        const el = cardAt(k);
        if (el) openRef.current(k, el);
        return;
      }
      goTo(k, true);
      setTimeout(() => {
        const el = cardAt(k);
        if (el) openRef.current(k, el);
      }, STEP_S * 1000 + 60);
    },
    [goTo]
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (openedRef.current) {
        setOpened(null);
        setTimeout(() => openById(id), 750);
      } else openById(id);
    };
    window.addEventListener("open-card", onOpen);
    return () => window.removeEventListener("open-card", onOpen);
  }, [openById]);

  /* ── controls: wheel / trackpad, arrow keys, swipe ── */
  useEffect(() => {
    // one step per scroll gesture: a burst of wheel events (including a
    // trackpad's inertial tail) counts once; a clearly new push mid-burst
    // counts again
    let lastEvent = 0;
    let lastStep = 0;
    let lastMag = 0;
    const onWheel = (e: WheelEvent) => {
      if (openedRef.current) return;
      const now = performance.now();
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const mag = Math.abs(d);
      const newGesture = now - lastEvent > 160;
      const newPush = now - lastStep > COOLDOWN_MS && mag > 20 && mag > lastMag * 1.6;
      lastEvent = now;
      lastMag = mag;
      if (mag < 2 || !(newGesture || newPush)) return;
      lastStep = now;
      step(d > 0 ? 1 : -1);
    };
    const onKey = (e: KeyboardEvent) => {
      if (openedRef.current || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [step]);

  /* drag: the wheel follows the finger or mouse, then settles on the nearest
     card (a quick flick of at least SWIPE_PX always moves one card) */
  const drag = useRef<{ x: number; y: number; rot: number; from: number; t: number; live: boolean } | null>(null);
  const dragged = useRef(false);
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  useEffect(() => {
    const down = (e: PointerEvent) => {
      if (openedRef.current || !e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
      const board = boardRef.current?.parentElement;
      if (!board || !board.contains(e.target as Node)) return;
      if ((e.target as HTMLElement).closest("a")) return;
      drag.current = { x: e.clientX, y: e.clientY, rot: rot.get(), from: indexRef.current, t: performance.now(), live: false };
    };
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (!d.live) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
        d.live = true;
        d.rot = rot.get();
        d.x = e.clientX;
        spinning.current?.stop();
        byUser.current = true;
        setInteracted(true);
        return;
      }
      // one card width of drag turns the wheel one card
      rot.set(d.rot + ((e.clientX - d.x) * SPACING) / (CARD_W * scaleRef.current));
    };
    const up = (e: PointerEvent) => {
      const d = drag.current;
      drag.current = null;
      if (!d || !d.live) return;
      dragged.current = true; // swallow the click that follows the drag
      setTimeout(() => (dragged.current = false), 0);
      const now = -rot.get() / SPACING;
      let k = Math.round(now);
      const dx = e.clientX - d.x;
      const quick = performance.now() - d.t < 300;
      if (k === d.from && Math.abs(dx) >= SWIPE_PX && quick) k = d.from + (dx < 0 ? 1 : -1);
      lastStepAt.current = performance.now();
      if (k === indexRef.current) setSettle((n) => n + 1);
      else setIndex(k);
    };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [rot]);

  /* keep keyboard focus on the card at the top as the wheel steps */
  useEffect(() => {
    const a = document.activeElement as HTMLElement | null;
    if (a?.dataset.pos !== undefined && Number(a.dataset.pos) !== index) cardAt(index)?.focus({ preventScroll: true });
  }, [index]);

  const onCardClick = (pos: number, el: HTMLButtonElement) => {
    if (dragged.current) return;
    if (pos === indexRef.current) open(pos, el);
    else goTo(pos);
  };

  /* positions to render: around where the wheel is now and where it's going */
  const now = -rot.get() / SPACING;
  const lo = Math.floor(Math.min(now, index)) - WINDOW;
  const hi = Math.ceil(Math.max(now, index)) + WINDOW;
  const positions = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const active = DECK[mod(index)];

  return (
    <>
      {/* measures the board so the wheel keeps the reference's proportions */}
      <div ref={boardRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />

      <p id="wheel-help" className="sr-only">
        Use the left and right arrow keys, scroll, or swipe to turn the wheel one card at a time. Press Enter on the
        card at the top to open it.
      </p>
      {/* hint: fades away after the first move */}
      <p
        aria-hidden="true"
        className={`absolute left-1/2 -translate-x-1/2 bottom-[3%] z-20 whitespace-nowrap font-wide uppercase text-[max(0.5rem,1.1vh)] tracking-[0.12em] text-neutral-700 pointer-events-none transition-opacity duration-700 ${
          interacted ? "opacity-0" : "opacity-100"
        }`}
      >
        ◄ Drag or scroll ►
      </p>
      <p className="sr-only" aria-live="polite">
        {interacted ? `${active.title}, ${mod(index) + 1} of ${N}` : ""}
      </p>

      {/* Wheel: a flat wheel turning around a point just below the board */}
      <div
        ref={wheelRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Portfolio sections"
        aria-describedby="wheel-help"
        className="wheel absolute left-1/2 w-0 h-0 z-0"
        style={{ top: wheelTop, transform: `scale(${scale})` }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        {/* the dial: dome, spokes and text track turn together on the pivot */}
        <motion.div className="absolute left-0 top-0 w-0 h-0 will-change-transform" style={{ rotate: rot, zIndex: 1 }}>
          <div
            aria-hidden="true"
            className="absolute rounded-full"
            style={{
              width: DISC_R * 2,
              height: DISC_R * 2,
              left: -DISC_R,
              top: -DISC_R,
              background: "#EAEAEA",
              boxShadow: "0 0 48px rgba(0,0,0,0.08)",
            }}
          />
          <svg
            aria-hidden="true"
            className="absolute overflow-visible"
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
            <text fontSize="5.5" fill="#BCBCBC" className="font-wide uppercase">
              <textPath href="#disc-text" textLength={2 * Math.PI * TEXT_R - 4} lengthAdjust="spacing">
                {RING_TEXT}
              </textPath>
            </text>
          </svg>
          {positions.map((pos) => (
            <div
              key={pos}
              aria-hidden="true"
              className="absolute left-0 top-0 w-0 h-0"
              style={{ transform: `rotate(${pos * SPACING}deg) translateY(-${LABEL_R}px)` }}
            >
              <span className="absolute left-0 top-0 -translate-x-1/2 block w-0 h-0 border-x-[4px] border-x-transparent border-b-[6px] border-b-[#111111]" />
              <span className="absolute left-0 top-[9px] -translate-x-1/2 font-wide text-[7.5px] tracking-[0.08em] leading-none uppercase whitespace-nowrap text-[#111111] [-webkit-text-stroke:0.035em_#111111]">
                {DECK[mod(pos)].wheelLabel}
              </span>
            </div>
          ))}
        </motion.div>

        {/* the cards: each placed every frame from the same live angle */}
        <div className="absolute left-0 top-0 w-0 h-0" style={{ zIndex: 2 }}>
          {positions.map((pos) => {
            const card = DECK[mod(pos)];
            const isActive = pos === index;
            const isOpen = opened?.pos === pos;
            const c = cardStyle(pos, rot.get());
            return (
              <div
                key={pos}
                ref={(el) => {
                  if (el) {
                    cardEls.current.set(pos, el);
                    applyCard(el, pos, rot.get());
                  } else cardEls.current.delete(pos);
                }}
                className="absolute will-change-transform"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  left: -CARD_W / 2,
                  top: -CARD_H / 2,
                  transformOrigin: "50% 50%",
                  transform: c.transform,
                  zIndex: c.zIndex,
                }}
              >
                <motion.button
                  type="button"
                  aria-label={isActive ? card.label : `Turn to ${card.title}`}
                  aria-current={isActive || undefined}
                  data-card={card.id}
                  data-pos={pos}
                  tabIndex={isActive ? 0 : -1}
                  onClick={(e) => onCardClick(pos, e.currentTarget)}
                  style={{ borderRadius: CARD_RADIUS, boxShadow: c.shadow }}
                  whileHover={reduceMotion ? undefined : { y: -10 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className={`relative block w-full h-full overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary transition-opacity ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {card.face}
                </motion.button>
              </div>
            );
          })}
        </div>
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
