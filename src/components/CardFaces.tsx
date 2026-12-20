"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Code2, FileText, GraduationCap, Mail, MailOpen, Send } from "lucide-react";

/* ─────────────── Living card faces for the hero wheel ───────────────
   Every card keeps animating all the time, whether or not it is the one at
   the top. Only transform / opacity are animated so it stays smooth. With
   "reduce motion" on, nothing moves. */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const useMotionOk = () => {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(!prefersReducedMotion()), []);
  return ok;
};

/** play a video only while it is on screen (the wheel keeps unseen copies of cards) */
const usePlayOnScreen = (vid: RefObject<HTMLVideoElement>, enabled: boolean) => {
  useEffect(() => {
    const v = vid.current;
    if (!v || !enabled) return;
    v.muted = true;
    // Play only the one film that is on the front of the wheel: two or more
    // decoding at once inside 3D-transformed cards halves the frame rate.
    const host = v.closest("[data-wheel-card]");
    const sync = () => {
      if (!host || host.hasAttribute("data-near")) v.play().catch(() => {});
      else v.pause();
    };
    const mo = host ? new MutationObserver(sync) : null;
    if (host && mo) mo.observe(host, { attributes: true, attributeFilter: ["data-near"] });
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) sync();
        else v.pause();
      },
      { threshold: 0.05 }
    );
    io.observe(v);
    return () => { io.disconnect(); mo?.disconnect(); };
  }, [vid, enabled]);
};

/* ── Me: slow push-in and a light sweep ── */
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

const TypedWords = ({ live }: { live: boolean }) => {
  const [text, setText] = useState(STACK[0]);
  useEffect(() => {
    if (!live) return;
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
  }, [live]);
  return (
    <span className="font-mono text-[0.62rem] font-semibold text-neutral-800">
      {"> "}
      {text}
      <span className="cf-anim cf-blink text-primary">▌</span>
    </span>
  );
};

const GLYPHS = ["{ }", "</>", "=>", "[ ]", "&&", "( )"];

export const SkillsFace = () => {
  const live = useMotionOk();
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-3 bg-neutral-100 text-neutral-950 overflow-hidden">
      {GLYPHS.map((g, i) => (
        <span
          key={g}
          aria-hidden="true"
          className="cf-anim cf-rise absolute bottom-0 font-mono text-[0.6rem] font-bold text-neutral-400"
          style={{ left: `${8 + i * 16}%`, animationDelay: `${i * -1.3}s`, animationDuration: `${6 + (i % 3)}s` }}
        >
          {g}
        </span>
      ))}
      <span className="relative w-16 h-16 flex items-center justify-center">
        <span aria-hidden="true" className="cf-anim cf-spin absolute -inset-3 rounded-full border border-dashed border-neutral-400">
          <span className="absolute -top-1 left-1/2 -ml-1 w-2 h-2 rounded-full bg-primary" />
        </span>
        <Code2 className="cf-anim cf-pulse w-16 h-16 text-primary" strokeWidth={2.5} />
      </span>
      <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.25em]">Skills</span>
      <TypedWords live={live} />
    </div>
  );
};

/* ── Experience: the test count climbs again and again, bars rise ── */
const useCountUp = (live: boolean, target: number, ms = 1600, rest = 2600) => {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!live) return;
    let raf = 0;
    let t0 = performance.now();
    const step = (now: number) => {
      const el = now - t0;
      if (el >= ms + rest) t0 = now;
      const p = Math.min(1, (now - t0) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [live, target, ms, rest]);
  return v;
};

export const ExperienceFace = () => {
  const live = useMotionOk();
  const tests = useCountUp(live, 416);
  return (
    <div className="relative w-full h-full p-3 flex flex-col bg-neutral-800 text-white overflow-hidden">
      <span className="font-display text-[0.5rem] uppercase tracking-[0.3em] text-white/60">2026 → now</span>
      <span className="absolute right-3 top-8 flex items-end gap-1 h-14" aria-hidden="true">
        {[40, 70, 52, 90, 66, 100].map((h, i) => (
          <span
            key={i}
            className={`cf-anim cf-rise-bar w-1.5 ${i === 5 ? "bg-primary" : "bg-white/30"}`}
            style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
      <span className="mt-auto font-display text-3xl font-extrabold leading-none text-primary tabular-nums">
        {tests}
      </span>
      <span className="text-[0.5rem] uppercase tracking-widest text-white/70 mt-1">tests · 8,000+ students</span>
      <span className="mt-2 font-display text-base font-extrabold uppercase leading-none">Experience</span>
      <span aria-hidden="true" className="cf-anim cf-scan-x absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
    </div>
  );
};

/* ── Company projects: the Nexus walkthrough plays inside the card ── */
export const CompanyFace = () => {
  const vid = useRef<HTMLVideoElement>(null);
  const live = useMotionOk();
  usePlayOnScreen(vid, live);
  return (
    <div className="relative w-full h-full bg-neutral-950 overflow-hidden">
      <video
        ref={vid}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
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

/* ── Personal projects: the ExpenseTrack film plays inside the card ── */
export const PersonalFace = () => {
  return (
    <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
      <img src="/videos/expensetrack-poster.jpg" alt="" className="cf-anim cf-kenburns absolute inset-0 w-full h-full object-cover" />
      <span className="absolute bottom-0 inset-x-0 p-3 pt-10 bg-gradient-to-t from-black via-black/85 to-transparent">
        <span className="block font-display text-[0.5rem] uppercase tracking-[0.25em] text-primary">Side builds</span>
        <span className="block font-display text-base font-extrabold uppercase leading-none text-white mt-1">
          Personal
          <br />
          Projects
        </span>
      </span>
    </div>
  );
};

/* ── Education: rings spread from the cap, which bobs; stars twinkle ── */
export const EducationFace = () => (
  <div className="relative w-full h-full p-3 flex flex-col bg-neutral-100 text-neutral-950 overflow-hidden">
    <span className="relative w-8 h-8">
      {[0, 1].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="cf-anim cf-ring absolute inset-0 rounded-full border border-primary"
          style={{ animationDelay: `${i * -1.4}s` }}
        />
      ))}
      <GraduationCap className="cf-anim cf-bob relative w-8 h-8" strokeWidth={2} />
    </span>
    {[
      ["62%", "14%", "0s"],
      ["80%", "34%", "-0.8s"],
      ["48%", "40%", "-1.6s"],
    ].map(([l, t, d], i) => (
      <span
        key={i}
        aria-hidden="true"
        className="cf-anim cf-twinkle absolute text-primary text-[0.7rem] leading-none"
        style={{ left: l, top: t, animationDelay: d }}
      >
        ✦
      </span>
    ))}
    <span className="mt-auto font-display text-[0.5rem] font-semibold uppercase tracking-[0.25em]">BCom · MERN</span>
    <span className="font-display text-lg font-extrabold uppercase leading-none">Education</span>
    <span className="cf-anim cf-grow-line mt-2 h-1 w-8 bg-primary" />
    <span aria-hidden="true" className="cf-anim cf-sweep-red absolute inset-0" />
  </div>
);

/* ── Resume: CV lines write themselves while a scanner passes over ── */
export const ResumeFace = () => (
  <div className="relative w-full h-full p-3 flex flex-col bg-neutral-950 text-white overflow-hidden">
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
    <span aria-hidden="true" className="cf-anim cf-scan-y absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
    <span className="mt-auto font-display text-4xl font-extrabold uppercase leading-none text-primary">CV</span>
    <span className="mt-1 font-display text-base font-extrabold uppercase leading-none">Resume</span>
    <span className="mt-1 text-[0.5rem] uppercase tracking-widest text-white/60">
      <span className="cf-anim cf-nudge inline-block">↓</span> View · Download
    </span>
  </div>
);

/* ── Contact: a paper plane flies across, the envelope opens, a dot pings ── */
export const ContactFace = () => (
  <div className="relative w-full h-full p-3 flex flex-col bg-primary text-neutral-950 overflow-hidden">
    <span className="relative inline-block w-6 h-6" aria-hidden="true">
      <Mail className="cf-anim cf-mail-a absolute inset-0 w-6 h-6" />
      <MailOpen className="cf-anim cf-mail-b absolute inset-0 w-6 h-6" />
      <span className="cf-anim cf-ping absolute -top-1 -right-1 w-2 h-2 rounded-full bg-neutral-950" />
    </span>
    <span aria-hidden="true" className="cf-anim cf-fly absolute left-0 top-[45%]">
      <Send className="w-5 h-5" strokeWidth={2.2} />
    </span>
    <span className="mt-auto font-display text-lg font-extrabold uppercase leading-none">
      Let&apos;s
      <br />
      Talk
    </span>
    <span className="cf-anim cf-grow-line mt-2 h-1 w-8 bg-neutral-950" />
  </div>
);
