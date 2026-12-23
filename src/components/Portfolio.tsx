"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { BracketCaption, Crosshair, SectionHeading } from "./BoardElements";

// TODO: add the Obsera Google Play Store URL here. Until then the card shows a
// disabled "Play Store link coming soon" button instead of a link.
const OBSERA_PLAY_STORE_URL = "";

/* A walkthrough that plays by itself inside the card: muted (browsers only
   allow autoplay when muted), looping, with no controls. With "reduce motion"
   on it stays on its poster frame. */
const AutoVideo = ({ src, poster, label }: { src: string; poster: string; label: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause();
    else v.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="auto"
      poster={poster}
      aria-label={label}
      className="w-full h-full object-cover bg-black pointer-events-none"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
};

type Project = {
  id: number;
  title: string;
  description: string;
  categories: string[];
  technologies: string[];
  features: string[];
  github?: string;
  live?: string;
  image?: string;
  badge?: string;
  /** small label above the title, instead of "Featured" */
  kind?: string;
  /** what the visitor's role was, shown under the title */
  role?: string;
  /** a product walkthrough that plays inside the card */
  video?: { src: string; poster: string; label: string };
};

/* group: show only company or personal projects (used by the hero's cards) */
const Portfolio = ({ embedded = false, group }: { embedded?: boolean; group?: "company" | "personal" }) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Production", "MERN", "Frontend", "Backend"];

  const featuredProjects: Project[] = [
    {
      id: 101,
      title: "D-AIDE Nexus",
      description: "Learning Support Centre ERP. An ERP that automates student admissions, documents, fees and university processing.",
      role: "Co-architect in a team of 2.",
      categories: ["Production", "Backend"],
      technologies: [
        "Next.js 16",
        "TypeScript",
        "Express 5",
        "PostgreSQL",
        "BullMQ",
        "Redis",
        "Razorpay",
        "PaddleOCR",
        "Tesseract.js",
        "Backblaze B2",
      ],
      features: [
        "76 tables, 183 REST endpoints and 3 roles in a TypeScript monorepo",
        "416 passing API tests, including concurrency and payment edge cases",
        "Razorpay payments with webhook verification, safe refunds and an append-only ledger",
        "Bank reconciliation from PDF, Excel and CSV statements, matched by UTR and amount",
        "Receipt OCR that read 34 of 34 test receipts correctly",
        "Background jobs for university submission files, with Excel and PDF export",
      ],
      badge: "Production, private",
      video: {
        src: "/videos/nexus-walkthrough.mp4",
        poster: "/videos/nexus-poster.jpg",
        label: "D-AIDE Nexus product walkthrough",
      },
    },
    {
      id: 102,
      title: "Obsera",
      description:
        "Enterprise HR, CRM & Accounting ERP. A three-app platform (React 19 web, React Native Android, Node/Express API) that runs HR, CRM, payroll and accounting for five subsidiary brands. It manages 8,000+ students in production, covering admissions, documents, payments and EMIs.",
      role: "Sole developer. I designed and built everything and deployed it to a self-managed VPS.",
      categories: ["Production", "Frontend", "Backend"],
      technologies: ["React 19", "React Native", "Node.js", "Express", "PostgreSQL", "Redis", "Nginx", "PM2"],
      features: [
        "55 data models, about 100 endpoints and 6 user roles",
        "Double-entry accounting with a 13-week cash forecast and automated risk alerts",
        "About 6,000 legacy student records migrated with a custom importer",
        "Android app live on the Play Store with GPS geo-fenced attendance and push notifications",
      ],
      badge: "Production, Google Play",
      video: {
        src: "/videos/obsera-ad-film.mp4",
        poster: "/videos/obsera-poster.jpg",
        label: "Obsera product film",
      },
    },
    {
      id: 105,
      title: "StudyDesk",
      kind: "Freelance · Client project",
      description:
        "A study workspace for students that works on phone and desktop. It keeps subjects, PDFs, notes, a focus timer, a planner and a calendar in one place. Built as one full-stack Next.js 16 app with TypeScript and MongoDB.",
      role: "I designed and built it.",
      categories: ["Frontend", "Backend"],
      technologies: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Better Auth", "Tailwind CSS 4", "Backblaze B2", "PDF.js"],
      features: [
        "Subjects with nested folders, links and private PDF uploads, read inside the app",
        "Quick notes that save as you type",
        "Focus timer with 45-minute study and 10-minute break sessions, timed on the server",
        "Planner with day, week and month views, linked to the focus timer",
        "Email and password login with database-backed sessions and rate limits",
        "Light and dark themes",
      ],
      video: {
        src: "/videos/studydesk-film.mp4",
        poster: "/videos/studydesk-poster.jpg",
        label: "StudyDesk product film",
      },
    },
    {
      id: 103,
      title: "ExpenseTrack",
      kind: "Finance app · Web, iOS, Android",
      description:
        "A personal finance tracker that shows where your money goes. One app for web (Next.js 16) and mobile (React Native/Expo), on a shared TypeScript/Express 5 API and MongoDB Atlas. Add a transaction, see smart insights and a spending breakdown, check monthly flow in analytics, and browse your spending on a calendar.",
      categories: ["MERN", "Frontend", "Backend"],
      technologies: [
        "Next.js 16",
        "React Native",
        "Expo",
        "TypeScript",
        "Express 5",
        "MongoDB Atlas",
        "Reanimated",
        "NativeWind",
        "Zustand",
        "Recharts",
      ],
      features: [
        "Rule-based spending insights and 60fps charts",
        "Overview, Analytics and Calendar screens, with a spending breakdown and monthly flow",
        "Secure Keychain/Keystore login storage",
        "Offline-first sync that prevents duplicate records when the phone reconnects",
        "Android release size cut by 47% (120 MB to 64 MB) with ARM-only Gradle builds",
      ],
      github: "https://github.com/ananthu-web/Expense-Tracker",
      live: "https://expense-tracker-xi-mauve-74.vercel.app",
      image: "/images/expensetrack.png",
      video: {
        src: "/videos/expensetrack-film.mp4",
        poster: "/videos/expensetrack-poster.jpg",
        label: "ExpenseTrack product film",
      },
    },
    {
      id: 104,
      title: "SportSpot",
      kind: "Turf booking app",
      description:
        "A sports court booking app: pick one of 19 sports, choose a date and an open slot, pay and get a QR ticket. Built with React, Node.js, Express and MongoDB, with JWT login and admin routes for managing courts.",
      categories: ["MERN", "Frontend", "Backend"],
      technologies: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "JWT"],
      features: [
        "19 sports to book, from football to swimming",
        "Date-wise slots, with booked slots shown live",
        "Razorpay payments with UPI and QR checkout, and QR tickets for instant booking confirmation",
        "JWT sign-in with bcrypt-hashed passwords, and admin routes for managing courts",
        "Nearby court search and a My Bookings page",
      ],
      github: "https://github.com/ananthu-web/SportSpot",
      live: "https://sportspot-1.onrender.com",
      image: "/images/sportspot.png",
      video: {
        src: "/videos/sportspot-film.mp4",
        poster: "/videos/sportspot-poster.jpg",
        label: "SportSpot product film",
      },
    },
  ];

  const projects: Project[] = [
    {
      id: 6,
      title: "Doorstep Mechanic",
      description: "An on-demand mechanic booking platform that connects users with certified mechanics for doorstep vehicle services and repairs.",
      categories: ["MERN"],
      technologies: ["React", "Node.js", "Express"],
      features: [
        "Real-time Mechanic Tracking",
        "Service Booking System",
        "In-app Chat Support",
        "Payment Integration",
        "Service History & Invoices",
      ],
      github: "https://github.com/ananthu-web",
      live: "https://doorstep-mechanic-demo.vercel.app",
      image: "https://www.shutterstock.com/image-illustration/coming-soon-black-color-background-600nw-2659927991.jpg",
    },
  ];

  const matchesFilter = (project: Project) =>
    activeFilter === "All" || project.categories.includes(activeFilter);

  const COMPANY = [101, 102];
  const inGroup = (p: Project) => !group || (group === "company") === COMPANY.includes(p.id);
  const filteredFeatured = featuredProjects.filter((p) => inGroup(p) && (group ? true : matchesFilter(p)));
  const filteredProjects = projects.filter((p) => inGroup(p) && (group ? true : matchesFilter(p)));

  const externalLinkClass = "flex items-center justify-center gap-2";

  return (
    <section id="portfolio" className={`${embedded ? "" : "py-24"} relative overflow-hidden`}>
      <div className={embedded ? "" : "container mx-auto px-4"}>
        {/* Header */}
        {!embedded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <SectionHeading>Selected Works</SectionHeading>
        </motion.div>
        )}

        {/* Filter Tabs */}
        {!group && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-3 mb-12 flex-wrap"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`px-5 py-1.5 rounded-full border-2 font-display text-xs font-bold uppercase tracking-[0.15em] transition-colors ${activeFilter === filter
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-foreground/30 text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>
        )}

        {/* Featured Projects */}
        {filteredFeatured.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {filteredFeatured.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 md:p-8 neumorphic neumorphic-hover flex flex-col group"
              >
                {/* Visual */}
                <div className="relative rounded-xl overflow-hidden border border-border bg-background bg-wireframe aspect-video mb-6 flex items-center justify-center">
                  {project.video ? (
                    <AutoVideo src={project.video.src} poster={project.video.poster} label={project.video.label} />
                  ) : project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-4 px-4 text-center">
                      <span className="font-display text-3xl md:text-4xl font-extrabold uppercase text-foreground">
                        {project.title}
                      </span>
                      <BracketCaption left={project.title.replace(/\s+/g, "_")} right="ERP" />
                    </div>
                  )}
                  {!project.video && <Crosshair className="absolute top-3 left-3" />}
                  {!project.video && <Crosshair className="absolute top-3 right-3" />}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="label-spaced text-[0.65rem] text-primary">
                    {project.kind ?? "Featured"}
                  </span>
                  {project.badge && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground border border-border px-3 py-1 rounded-full">
                      <Lock size={12} aria-hidden="true" />
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold uppercase text-foreground mt-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                  {project.description}
                </p>
                {project.role && (
                  <p className="text-sm mt-3 text-foreground/90">
                    <span className="label-spaced text-[0.65rem] mr-2">· My role</span>
                    {project.role}
                  </p>
                )}

                {project.features.length > 0 && (
                  <>
                    <p className="label-spaced text-[0.65rem] mt-5">· Highlights</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm text-muted-foreground">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </>
                )}

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium text-foreground neumorphic-inset"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto pt-6">
                  {project.github && (
                    <Button asChild size="sm" variant="outline" className="flex-1 ">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                        <Github size={16} />
                        GitHub
                      </a>
                    </Button>
                  )}
                  {project.live && (
                    <Button asChild size="sm" className="flex-1 ">
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  {project.id === 102 &&
                    (OBSERA_PLAY_STORE_URL ? (
                      <Button asChild size="sm" className="flex-1 ">
                        <a href={OBSERA_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                          <ExternalLink size={16} />
                          Google Play
                        </a>
                      </Button>
                    ) : (
                      <Button size="sm" disabled className="flex-1">
                        Play Store link coming soon
                      </Button>
                    ))}
                  {project.id === 101 && (
                    <p className="text-xs text-muted-foreground self-center">
                      Private company project, no public links.
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* More Projects */}
        {filteredProjects.length > 0 && (
          <>
            <SectionHeading as="h3" size="md" className="mb-8">More Projects</SectionHeading>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 neumorphic neumorphic-hover"
                >
                  {/* Project Image */}
                  <div className="rounded-xl overflow-hidden border border-border mb-6">
                    <div className="aspect-video flex items-center justify-center">
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-4">
                    <div>
                      <span className="label-spaced text-[0.65rem] text-primary">
                        {project.categories[0]}
                      </span>
                      <h3 className="font-display text-lg font-bold uppercase text-foreground mt-3">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-medium text-foreground neumorphic-inset"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium text-muted-foreground neumorphic-inset">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <Button asChild size="sm" variant="outline" className="flex-1 ">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                          <Github size={16} />
                          GitHub
                        </a>
                      </Button>
                      <Button asChild size="sm" className="flex-1 ">
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
