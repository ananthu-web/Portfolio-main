"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, ExternalLink, Github, Lock, Mail, X } from "lucide-react";

/* ───────────────────────── Card data ───────────────────────── */

type Theme = "red" | "light" | "dark" | "photo";

type CardDef = {
  id: string;
  label: string; // accessible name
  theme: Theme;
  face: ReactNode;
  title: string;
  kicker: string;
  section: string; // page section to jump to from the overlay
  sectionLabel: string;
  body: ReactNode;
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

const LinkButton = ({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-colors ${
      primary
        ? "bg-primary text-primary-foreground hover:bg-primary/85"
        : "border-2 border-foreground hover:bg-foreground hover:text-background"
    }`}
  >
    {children}
  </a>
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
    section: "about",
    sectionLabel: "See experience",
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
    section: "skills",
    sectionLabel: "All skills",
    face: (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-primary text-neutral-950">
        <span className="absolute top-3 w-1.5 h-1.5 rounded-full bg-neutral-950" />
        <Code2 className="w-16 h-16" strokeWidth={2.5} />
        <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.25em]">Full Stack</span>
      </div>
    ),
    body: (
      <div className="grid md:grid-cols-2 gap-8">
        {[
          ["Frontend", ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query/Table", "Framer Motion"]],
          ["Backend", ["Node.js", "Express", "REST APIs", "Zod", "BullMQ", "Socket.IO", "JWT"]],
          ["Databases", ["PostgreSQL", "Drizzle ORM", "MongoDB (Mongoose, Atlas)", "Redis"]],
          ["Mobile", ["React Native (Expo)", "NativeWind", "Firebase Cloud Messaging"]],
          ["DevOps", ["Ubuntu Linux VPS", "Nginx", "PM2", "Let's Encrypt SSL", "Vercel", "Render"]],
          ["Testing", ["Vitest", "Supertest", "Playwright"]],
        ].map(([name, items]) => (
          <div key={name as string} className="space-y-3">
            <p className="font-display text-sm font-bold uppercase tracking-wider">{name as string}</p>
            <Chips items={items as string[]} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "about",
    label: "Open: about me",
    theme: "photo",
    title: "Ananthu Vinod NM",
    kicker: "About me",
    section: "about",
    sectionLabel: "Full story",
    face: (
      <div className="relative w-full h-full bg-neutral-900">
        <img src="/images/profile-photo.jpg" alt="" className="w-full h-full object-cover grayscale contrast-125" />
        <span className="absolute top-2 right-2 font-display text-[0.5rem] font-bold leading-tight text-white/80 text-right">
          AVN
          <br />
          2026
        </span>
      </div>
    ),
    body: (
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-10">
        <div className="space-y-5 text-lg leading-relaxed">
          <p className="text-foreground/90">
            I&apos;m a Full Stack Software Engineer who builds and runs production ERP systems end to end. I co-architected D-AIDE Nexus and single-handedly built Obsera, two enterprise ERPs that manage 8,000+ students with their admissions, documents, payments and EMIs.
          </p>
          <p className="text-muted-foreground">
            I&apos;m strong in payments and reconciliation, double-entry accounting, OCR, background jobs, data migration and VPS deployment. Outside code I enjoy sports and investing.
          </p>
        </div>
        <dl className="space-y-5">
          {[
            ["Now", "Full Stack Software Engineer, D-AIDE Global Careers LLP (Feb 2026 – Present)"],
            ["Based in", "Calicut (Kozhikode), Kerala, India"],
            ["Education", "BCom, Computer Application, Peekay CICS (2021 – 2024)"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="label-spaced text-[0.65rem]">· {k}</dt>
              <dd className="text-foreground mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    ),
  },
  {
    id: "nexus",
    label: "Open: D-AIDE Nexus project",
    theme: "dark",
    title: "D-AIDE Nexus",
    kicker: "Production · Private",
    section: "portfolio",
    sectionLabel: "All work",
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
    section: "portfolio",
    sectionLabel: "All work",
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
    id: "expensetrack",
    label: "Open: ExpenseTrack project",
    theme: "dark",
    title: "ExpenseTrack",
    kicker: "Web + Mobile",
    section: "portfolio",
    sectionLabel: "All work",
    face: (
      <div className="relative w-full h-full bg-neutral-900">
        <img src="/images/expensetrack.png" alt="" className="w-full h-full object-cover object-left-top" />
        <span className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black to-transparent font-display text-xs font-extrabold uppercase text-white">
          ExpenseTrack
        </span>
      </div>
    ),
    body: (
      <ProjectBody
        description="One finance tracker for web (Next.js 16) and mobile (React Native/Expo) on a shared TypeScript/Express 5 API and MongoDB Atlas."
        features={[
          "Rule-based spending insights",
          "60fps charts",
          "Secure Keychain/Keystore login storage",
          "Offline-first sync that prevents duplicate records",
          "Android release cut by 47% (120 MB to 64 MB)",
        ]}
        tech={["Next.js 16", "React Native", "Expo", "TypeScript", "Express 5", "MongoDB Atlas"]}
        links={
          <>
            <LinkButton href="https://expense-tracker-xi-mauve-74.vercel.app" primary>
              <ExternalLink size={16} /> Live demo
            </LinkButton>
            <LinkButton href="https://github.com/ananthu-web/Expense-Tracker">
              <Github size={16} /> GitHub
            </LinkButton>
          </>
        }
      />
    ),
  },
  {
    id: "sportspot",
    label: "Open: SportSpot project",
    theme: "dark",
    title: "SportSpot",
    kicker: "MERN",
    section: "portfolio",
    sectionLabel: "All work",
    face: (
      <div className="relative w-full h-full bg-neutral-900">
        <img src="/images/sportspot.png" alt="" className="w-full h-full object-cover" />
        <span className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black to-transparent font-display text-xs font-extrabold uppercase text-white">
          SportSpot
        </span>
      </div>
    ),
    body: (
      <ProjectBody
        description="Turf booking app with JWT login and slot reservation."
        features={["JWT login", "Slot reservation"]}
        tech={["React", "Node.js", "Express", "MongoDB"]}
        links={
          <>
            <LinkButton href="https://sportspot-1.onrender.com" primary>
              <ExternalLink size={16} /> Live demo
            </LinkButton>
            <LinkButton href="https://github.com/ananthu-web/SportSpot">
              <Github size={16} /> GitHub
            </LinkButton>
          </>
        }
      />
    ),
  },
  {
    id: "contact",
    label: "Open: contact details",
    theme: "light",
    title: "Let's Talk",
    kicker: "Contact",
    section: "contact",
    sectionLabel: "Send a message",
    face: (
      <div className="w-full h-full p-3 flex flex-col bg-neutral-100 text-neutral-950">
        <Mail className="w-6 h-6" />
        <span className="mt-auto font-display text-lg font-extrabold uppercase leading-none">
          Let&apos;s
          <br />
          Talk
        </span>
        <span className="mt-2 h-1 w-8 bg-primary" />
      </div>
    ),
    body: (
      <dl className="grid sm:grid-cols-2 gap-6">
        {[
          ["Email", "ananthuvinodjr11@gmail.com", "mailto:ananthuvinodjr11@gmail.com"],
          ["Phone", "+91 9656121945", "tel:+919656121945"],
          ["LinkedIn", "ananthu-vinod-a35063335", "https://www.linkedin.com/in/ananthu-vinod-a35063335"],
          ["GitHub", "ananthu-web", "https://github.com/ananthu-web"],
          ["Location", "Calicut (Kozhikode), Kerala, India", ""],
        ].map(([k, v, href]) => (
          <div key={k} className="p-5 rounded-xl border border-border">
            <dt className="label-spaced text-[0.65rem]">{k}</dt>
            <dd className="mt-1 text-lg">
              {href ? (
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="hover:text-primary transition-colors"
                >
                  {v}
                </a>
              ) : (
                v
              )}
            </dd>
          </div>
        ))}
      </dl>
    ),
  },
];

/* ───────────────────────── Geometry ───────────────────────── */

const CARD_W = 144;
const CARD_H = 208;
const RADIUS = 380; // card centre distance from wheel centre (unscaled px)
const COPIES = 2; // the deck is repeated so the wheel is full all the way round
const SLOTS = DECK.length * COPIES;
const SPACING = 360 / SLOTS;
const STEP_MS = 2600;

const normalize = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

type Opened = { card: CardDef; rect: { x: number; y: number; w: number; h: number; rotate: number } };

/* ───────────────────────── Wheel ───────────────────────── */

export const HeroDeck = () => {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [opened, setOpened] = useState<Opened | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const paused = hovering || !!opened || !!reduceMotion;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(t);
  }, [paused]);

  const wheelRotate = -step * SPACING;

  const open = (card: CardDef, slot: number, el: HTMLButtonElement) => {
    const r = el.getBoundingClientRect();
    const scale = window.innerWidth < 640 ? 0.6 : window.innerWidth < 768 ? 0.75 : 1;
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
        rotate: normalize(slot * SPACING + wheelRotate),
      },
    });
  };

  const close = useCallback(() => {
    setOpened(null);
    // give focus back to the card that opened the view
    setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  return (
    <>
      {/* Wheel: everything rotates around a point below the board */}
      <div
        className="absolute left-1/2 top-[calc(100%+96px)] sm:top-[calc(100%+120px)] md:top-[calc(100%+160px)] w-0 h-0 scale-[0.6] sm:scale-75 md:scale-100"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        <span
          aria-hidden="true"
          className="absolute -translate-x-1/2 font-display text-sm font-extrabold uppercase text-center leading-tight text-neutral-950 z-10"
          style={{ left: 0, top: -250 }}
        >
          ▲
          <br />
          Me
        </span>
        <motion.div
          className="absolute left-0 top-0 w-0 h-0"
          animate={{ rotate: wheelRotate }}
          transition={{ type: "spring", stiffness: 60, damping: 14, mass: 1 }}
        >
          {/* disc */}
          <div
            aria-hidden="true"
            className="absolute rounded-full bg-neutral-200/80 border border-neutral-400/60"
            style={{ width: 660, height: 660, left: -330, top: -330 }}
          >
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-neutral-500">
              <defs>
                <path id="disc-text" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
              </defs>
              <text fontSize="4.6" letterSpacing="3" fill="currentColor" className="font-display uppercase">
                <textPath href="#disc-text">
                  Portfolio · Portfolio · Portfolio · Portfolio · Portfolio · Portfolio · Portfolio · Portfolio ·
                </textPath>
              </text>
              <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 2" />
            </svg>
          </div>

          {/* cards */}
          {Array.from({ length: SLOTS }).map((_, slot) => {
            const card = DECK[slot % DECK.length];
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
                  aria-hidden={isCopy || undefined}
                  tabIndex={isCopy ? -1 : 0}
                  onClick={(e) => open(card, slot, e.currentTarget)}
                  whileHover={reduceMotion ? undefined : { y: -16, scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative block w-full h-full rounded-xl overflow-hidden shadow-[0_18px_36px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary transition-opacity ${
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

      <AnimatePresence>{opened && <CardView key={opened.card.id} opened={opened} onClose={close} />}</AnimatePresence>
    </>
  );
};

/* ───────────────────── Full-screen view ───────────────────── */

const CardView = ({ opened, onClose }: { opened: Opened; onClose: () => void }) => {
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

  const goToSection = () => {
    onClose();
    setTimeout(() => document.getElementById(card.section)?.scrollIntoView({ behavior: "smooth" }), 450);
  };

  const from = { left: rect.x, top: rect.y, width: rect.w, height: rect.h, rotate: rect.rotate, borderRadius: 12 };
  const to = { left: 0, top: 0, width: vw || "100vw", height: vh || "100vh", rotate: 0, borderRadius: 0 };
  const ease = [0.76, 0, 0.24, 1] as const;

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby={`card-${card.id}-title`}>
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
          <div className="relative min-h-[42vh] flex flex-col justify-end px-6 md:px-16 pb-10 pt-24 overflow-hidden">
            {card.theme === "photo" && (
              <img
                src="/images/profile-photo.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-top grayscale opacity-40"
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
            <div className="max-w-5xl">{card.body}</div>
            <button
              onClick={goToSection}
              className="mt-12 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-primary hover:gap-4 transition-all"
            >
              {card.sectionLabel} <ArrowRight size={16} />
            </button>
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
