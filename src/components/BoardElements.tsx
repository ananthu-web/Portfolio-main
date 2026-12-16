import type { ReactNode } from "react";

/** Section title in the reference style: white play-triangle + red uppercase display text. */
export const SectionHeading = ({
  children,
  as: Tag = "h2",
  size = "lg",
  className = "",
}: {
  children: ReactNode;
  as?: "h2" | "h3";
  size?: "lg" | "md";
  className?: string;
}) => (
  <Tag
    className={`flex items-center gap-4 font-display font-bold uppercase text-primary tracking-wide ${
      size === "lg" ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"
    } ${className}`}
  >
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-foreground ${size === "lg" ? "w-3 h-4 md:w-4 md:h-5" : "w-2.5 h-3"}`}
      style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
    />
    {children}
  </Tag>
);

/** Small outlined pill label, like the reference's VIE / ENG tags. */
export const PillTag = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center justify-center min-w-[5.5rem] px-4 py-0.5 border-2 border-foreground rounded-full font-display text-xs font-bold uppercase tracking-[0.2em] text-foreground">
    {children}
  </span>
);

/** Bracketed caption: [ ANANTHU | SELECTED_WORKS ] */
export const BracketCaption = ({ left, right }: { left: string; right: string }) => (
  <p
    className="inline-flex items-center gap-3 px-4 py-1.5 font-display text-[0.7rem] uppercase tracking-[0.3em] text-foreground/80 relative"
    aria-hidden="true"
  >
    <span className="absolute left-0 top-0 bottom-0 w-2 border-l border-y border-foreground/50" />
    {left}
    <span className="text-foreground/40">|</span>
    {right}
    <span className="absolute right-0 top-0 bottom-0 w-2 border-r border-y border-foreground/50" />
  </p>
);

/** Thin crosshair marker used as board decoration. */
export const Crosshair = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={`w-6 h-6 text-foreground/40 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
  >
    <circle cx="12" cy="12" r="6" />
    <path d="M12 2v6M12 16v6M2 12h6M16 12h6" />
  </svg>
);

/** Horizontal hairline that connects a label to its value. */
export const Connector = () => (
  <span aria-hidden="true" className="hidden sm:block flex-1 min-w-8 h-px bg-foreground/25" />
);
