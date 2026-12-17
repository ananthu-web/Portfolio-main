"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
   screen: the top card is 30.9% of the height tall with a 0.70 shape (23.1% of
   the reference's width), its top edge at 47.8% and centre at 63.3%.
   Neighbours sit ~26deg apart around a wheel centred ~48% of the height below
   the top card's centre. The dashed ring is ~0.54 of that radius with "▲ ME"
   on its top; the soft disc ~0.67. The wheel leans back in perspective so the
   outer cards foreshorten. Numbers below are unscaled "card" units; the wheel
   is scaled to the board (see useBoard). */
const CARD_W = 144;
const CARD_H = 222; // reads 0.70 on screen once the wheel leans back
const SLOTS = 14; // 360 / 14 ≈ 25.7deg between neighbours
const SPACING = 360 / SLOTS;
const TILT = 14; // wheel leans back gently, degrees
const RADIUS = Math.round((2.236 * CARD_W) / Math.cos((TILT * Math.PI) / 180)); // on screen ≈ 2.24 card widths
const DISC_R = Math.round(0.67 * RADIUS);
const RING_R = 0.54 * RADIUS; // dashed ring, "▲ ME" on its top
const PERSPECTIVE = 1800;
/* how much the tilt shrinks the top card and pulls it toward the wheel centre */
const TOP_Z = RADIUS * Math.sin((TILT * Math.PI) / 180);
const TOP_K = PERSPECTIVE / (PERSPECTIVE + TOP_Z);
const TOP_Y = RADIUS * Math.cos((TILT * Math.PI) / 180) * TOP_K;
/* slots 0-7 hold the deck; slots 8-13 repeat cards 2-7 so that the eight
   slots in view (12, 13, 0 ... 5) are all different */
const cardAt = (slot: number) => DECK[slot < DECK.length ? slot : slot - 6];

/* The reference is a pendulum with a 5.0 s cycle (measured): swing one card
   over ~1.6 s, easing in and out, hold ~0.75 s, swing back, hold ~1.07 s.
   Rest: "about" (the photo) in the centre with the red "skills" card on its
   left; swing: the red card comes to the centre. */
const REST = -2 * SPACING;
const SWUNG = -1 * SPACING;
const SWING_S = 1.6;
const HOLD_AFTER_SWING_MS = 750;
const HOLD_AFTER_RETURN_MS = 1070;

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
  const cardW = Math.min(0.2163 * size.h, 0.4 * size.w); // on-screen width of the top card (0.70 × 30.9%)
  const scale = cardW / (CARD_W * TOP_K);
  const cardCentre = 0.633 * size.h;
  return { scale, wheelTop: cardCentre + TOP_Y * scale };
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
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(
      () => setSwung((v) => !v),
      SWING_S * 1000 + (swung ? HOLD_AFTER_SWING_MS : HOLD_AFTER_RETURN_MS)
    );
    return () => clearTimeout(t);
  }, [paused, swung]);

  const wheelRotate = swung ? SWUNG : REST;

  const open = (card: CardDef, slot: number, el: HTMLButtonElement) => {
    const r = el.getBoundingClientRect();
    const w = CARD_W * scale * TOP_K;
    const h = CARD_H * scale * TOP_K;
    triggerRef.current = el;
    setOpened({
      card,
      rect: {
        x: r.left + r.width / 2 - w / 2,
        y: r.top + r.height / 2 - h / 2,
        w,
        h,
        rotate: normalize(slot * SPACING + wheelRotate),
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

      {/* Wheel: rotates around a point below the board, leaning back in perspective */}
      <div
        className="absolute left-1/2 w-0 h-0 z-0"
        style={{ top: wheelTop, transform: `scale(${scale})`, perspective: PERSPECTIVE }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        <div className="absolute left-0 top-0 w-0 h-0" style={{ transform: `rotateX(${TILT}deg)` }}>
          <motion.div
            className="absolute left-0 top-0 w-0 h-0"
            initial={false}
            animate={{ rotate: wheelRotate }}
            transition={{ duration: SWING_S, ease: [0.45, 0, 0.55, 1] }}
          >
            {/* soft disc with the dashed ring and the PORTFOLIO text ring */}
            <div
              aria-hidden="true"
              className="absolute rounded-full"
              style={{
                width: DISC_R * 2,
                height: DISC_R * 2,
                left: -DISC_R,
                top: -DISC_R,
                background: "radial-gradient(circle, #e6e6e6 0%, #e2e2e2 60%, #dadada 100%)",
              }}
            >
              <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-neutral-500">
                <defs>
                  <path id="disc-text" d="M100,100 m-70.15,0 a70.15,70.15 0 1,1 140.30,0 a70.15,70.15 0 1,1 -140.30,0" />
                </defs>
                <text fontSize="3.2" letterSpacing="1.4" fill="currentColor" className="font-wide uppercase">
                  <textPath href="#disc-text">
                    Portfolio · Portfolio · Portfolio · Portfolio · Portfolio · Portfolio ·
                  </textPath>
                </text>
                <circle cx="100" cy="100" r="80.60" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
              </svg>
            </div>

            {/* cards */}
            {Array.from({ length: SLOTS }).map((_, slot) => {
              const card = cardAt(slot);
              const isCopy = slot >= DECK.length;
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
                    transform: `rotate(${slot * SPACING}deg) translateY(-${RADIUS}px)`,
                  }}
                >
                  <motion.button
                    type="button"
                    aria-label={card.label}
                    data-card={card.id}
                    data-slot={slot}
                    aria-hidden={isCopy || undefined}
                    tabIndex={isCopy ? -1 : 0}
                    onClick={(e) => open(card, slot, e.currentTarget)}
                    whileHover={reduceMotion ? undefined : { y: -14, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative block w-full h-full rounded-[12px] overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary transition-opacity ${
                      isOpen ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {card.face}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>

          {/* "▲ ME" sits on the dashed ring's top and does not turn */}
          <span
            aria-hidden="true"
            className="absolute -translate-x-1/2 -translate-y-[55%] font-wide text-[12px] uppercase text-center leading-[1.1] text-neutral-950 [-webkit-text-stroke:0.03em_#0a0a0a]"
            style={{ left: 0, top: -RING_R }}
          >
            ▲
            <br />
            Me
          </span>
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
