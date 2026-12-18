"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Code2, FileText, GraduationCap, Mail, MailOpen } from "lucide-react";

/* ─────────────── Living card faces for the hero wheel ───────────────
   Each face has a small animation that runs only while its card is "near"
   the top (the card at the top and its two neighbours). The wheel marks
   those cards with data-near (see HeroDeck's applyCard); CSS animations
   (.cf-anim in globals.css) pause themselves otherwise, and the few that
   need script (counting, typing, video) read the same flag with useNear.
   With "reduce motion" on, nothing moves. */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** true while the card this element sits in is near the top of the wheel */
const useNear = (ref: RefObject<HTMLElement>) => {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const card = ref.current?.closest("[data-wheel-card]");
    if (!card) return;
    const read = () => setNear(card.hasAttribute("data-near") && !prefersReducedMotion());
    read();
    const mo = new MutationObserver(read);
    mo.observe(card, { attributes: true, attributeFilter: ["data-near"] });
    return () => mo.disconnect();
  }, [ref]);
  return near;
};

/* ── Me: a slow push-in on the photo and a soft light sweep ── */
export const MeFace = () => (
  <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
    <img
      src="/images/ananthu-card.jpg"
      alt=""
      className="cf-anim cf-kenburns w-full h-full object-cover grayscale contrast-125"
    />
    <span aria-hidden="true" className="cf-anim cf-sweep absolute inset-0" />
    <span className="absolute top-2 right-2 font-display text-[0.5rem] font-bold leading-tight text-white/80 text-right">
      AVN
      <br />
      2026
    </span>
  </div>
);

/* ── Skills: the stack types itself, word by word ── */
const STACK = ["Next.js", "React", "React Native", "Node.js", "TypeScript", "PostgreSQL"];

const TypedWords = ({ near }: { near: boolean }) => {
  const [text, setText] = useState(STACK[0]);
  useEffect(() => {
    if (!near) {
      setText(STACK[0]);
      return;
    }
    let word = 0;
    let n = 0;
    let erasing = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = STACK[word];
      if (!erasing) {
        n++;
        setText(w.slice(0, n));
        if (n === w.length) {
          erasing = true;
          t = setTimeout(tick, 900);
          return;
        }
        t = setTimeout(tick, 70);
      } else {
        n--;
        setText(w.slice(0, n));
        if (n === 0) {
          erasing = false;
          word = (word + 1) % STACK.length;
          t = setTimeout(tick, 200);
          return;
        }
        t = setTimeout(tick, 35);
      }
    };
    n = STACK[0].length;
    erasing = true;
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [near]);
  return (
    <span className="font-mono text-[0.62rem] font-semibold text-neutral-800">
      {"> "}
      {text}
      <span className="cf-anim cf-blink text-primary">▌</span>
    </span>
  );
};

export const SkillsFace = () => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNear(ref);
  return (
    <div
      ref={ref}
      className="w-full h-full flex flex-col items-center justify-center gap-3 bg-neutral-100 text-neutral-950"
    >
      <span className="absolute top-3 w-1.5 h-1.5 rounded-full bg-primary" />
      <Code2 className="w-16 h-16 text-primary" strokeWidth={2.5} />
      <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.25em]">Skills</span>
      <TypedWords near={near} />
    </div>
  );
};

/* ── Experience: the number counts up, the timeline bars grow ── */
const useCountUp = (near: boolean, target: number, ms = 1600) => {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!near) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setV(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [near, target, ms]);
  return v;
};

export const ExperienceFace = () => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNear(ref);
  const tests = useCountUp(near, 416);
  return (
    <div ref={ref} className="w-full h-full p-3 flex flex-col bg-neutral-800 text-white">
      <span className="font-display text-[0.5rem] uppercase tracking-[0.3em] text-white/60">2026 → now</span>
      <span className="mt-3 flex flex-col gap-1.5" aria-hidden="true">
        <span className="cf-anim cf-grow h-1 w-16 bg-primary" style={{ animationDelay: "0s" }} />
        <span className="cf-anim cf-grow h-1 w-10 bg-white/25" style={{ animationDelay: "0.35s" }} />
        <span className="cf-anim cf-grow h-1 w-12 bg-white/25" style={{ animationDelay: "0.7s" }} />
      </span>
      <span className="mt-auto font-display text-3xl font-extrabold leading-none text-primary tabular-nums">
        {tests}
      </span>
      <span className="text-[0.5rem] uppercase tracking-widest text-white/70 mt-1">tests · 8,000+ students</span>
      <span className="mt-2 font-display text-base font-extrabold uppercase leading-none">Experience</span>
    </div>
  );
};

/* ── Company projects: the Nexus walkthrough plays inside the card ── */
export const CompanyFace = () => {
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const near = useNear(ref);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    if (near) v.play().catch(() => {});
    else v.pause();
  }, [near]);
  return (
    <div ref={ref} className="relative w-full h-full bg-neutral-950 overflow-hidden">
      <video
        ref={vid}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        poster="/videos/nexus-poster.jpg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/nexus-walkthrough.mp4" type="video/mp4" />
      </video>
      <span aria-hidden="true" className="absolute inset-0 bg-black/30" />
      <span className="absolute bottom-0 inset-x-0 p-3 pt-10 bg-gradient-to-t from-black via-black/85 to-transparent">
        <span className="block font-display text-[0.5rem] uppercase tracking-[0.25em] text-primary">Production ERPs</span>
        <span className="block font-display text-base font-extrabold uppercase leading-none text-white mt-1">
          Company
          <br />
          Projects
        </span>
      </span>
    </div>
  );
};

/* ── Personal projects: the app screenshot slowly pans, like using it ── */
export const PersonalFace = () => (
  <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
    <img
      src="/images/expensetrack.png"
      alt=""
      className="cf-anim cf-pan w-full h-full object-cover opacity-80"
    />
    <span className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
      <span className="block font-display text-[0.5rem] uppercase tracking-[0.25em] text-primary">Side builds</span>
      <span className="block font-display text-base font-extrabold uppercase leading-none text-white mt-1">
        Personal
        <br />
        Projects
      </span>
    </span>
  </div>
);

/* ── Education: the cap bobs and a soft shine passes over the card ── */
export const EducationFace = () => (
  <div className="relative w-full h-full p-3 flex flex-col bg-neutral-100 text-neutral-950 overflow-hidden">
    <GraduationCap className="cf-anim cf-bob w-8 h-8" strokeWidth={2} />
    <span className="mt-auto font-display text-[0.5rem] font-semibold uppercase tracking-[0.25em]">BCom · MERN</span>
    <span className="font-display text-lg font-extrabold uppercase leading-none">Education</span>
    <span className="mt-2 h-1 w-8 bg-primary" />
    <span aria-hidden="true" className="cf-anim cf-sweep-red absolute inset-0" />
  </div>
);

/* ── Resume: the lines of the CV draw in, and the download arrow nudges ── */
export const ResumeFace = () => (
  <div className="w-full h-full p-3 flex flex-col bg-neutral-950 text-white">
    <FileText className="w-6 h-6 text-white/70" />
    <span className="mt-3 flex flex-col gap-1.5" aria-hidden="true">
      {[28, 22, 26, 16, 24].map((w, i) => (
        <span
          key={i}
          className="cf-anim cf-grow h-[3px] bg-white/35"
          style={{ width: `${w * 3}px`, animationDelay: `${i * 0.28}s` }}
        />
      ))}
    </span>
    <span className="mt-auto font-display text-4xl font-extrabold uppercase leading-none text-primary">CV</span>
    <span className="mt-1 font-display text-base font-extrabold uppercase leading-none">Resume</span>
    <span className="mt-1 text-[0.5rem] uppercase tracking-widest text-white/60">
      <span className="cf-anim cf-nudge inline-block">↓</span> View · Download
    </span>
  </div>
);

/* ── Contact: the envelope opens and closes, a new-message dot pings ── */
export const ContactFace = () => (
  <div className="w-full h-full p-3 flex flex-col bg-primary text-neutral-950">
    <span className="relative inline-block w-6 h-6" aria-hidden="true">
      <Mail className="cf-anim cf-mail-a absolute inset-0 w-6 h-6" />
      <MailOpen className="cf-anim cf-mail-b absolute inset-0 w-6 h-6" />
      <span className="cf-anim cf-ping absolute -top-1 -right-1 w-2 h-2 rounded-full bg-neutral-950" />
    </span>
    <span className="mt-auto font-display text-lg font-extrabold uppercase leading-none">
      Let&apos;s
      <br />
      Talk
    </span>
    <span className="mt-2 h-1 w-8 bg-neutral-950" />
  </div>
);
