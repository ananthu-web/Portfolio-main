import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Lock } from "lucide-react";
import { Button } from "./ui/button";

// TODO: add the Obsera Google Play Store URL here. Until then the card shows a
// disabled "Play Store link coming soon" button instead of a link.
const OBSERA_PLAY_STORE_URL = "";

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
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Production", "MERN", "Frontend", "Backend"];

  const featuredProjects: Project[] = [
    {
      id: 101,
      title: "D-AIDE Nexus",
      description: "Learning Support Centre ERP. A TypeScript monorepo that automates admissions, documents, fees and university processing.",
      categories: ["Production", "Backend"],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "BullMQ", "Razorpay"],
      features: [
        "76 tables, 183 REST endpoints and 3 roles",
        "416 passing API tests (Vitest, Supertest)",
        "Razorpay payments with webhook verification, safe refunds and an append-only ledger",
        "Bank reconciliation from PDF, Excel and CSV statements, matched by UTR and amount",
        "Receipt OCR pipeline that read 34 of 34 test receipts correctly",
      ],
      badge: "Production, private",
    },
    {
      id: 102,
      title: "Obsera",
      description: "HR, CRM and accounting ERP for web and Android, built as a 3-app system across five subsidiary brands.",
      categories: ["Production", "Frontend", "Backend"],
      technologies: ["React 19", "React Native", "Node.js", "Express", "PostgreSQL"],
      features: [
        "55 data models, about 100 endpoints and 6 roles",
        "Manages 8,000+ students in production",
        "Double-entry accounting with financial reports, a 13-week cash forecast and risk alerts",
        "Migrated about 6,000 legacy student records with a custom importer",
        "Android app on Google Play with GPS geo-fenced attendance and push notifications",
      ],
      badge: "Production, Google Play",
    },
    {
      id: 103,
      title: "ExpenseTrack",
      description: "One finance tracker for web (Next.js 16) and mobile (React Native/Expo) on a shared TypeScript/Express 5 API and MongoDB Atlas.",
      categories: ["MERN", "Frontend", "Backend"],
      technologies: ["Next.js 16", "React Native", "Expo", "TypeScript", "Express 5", "MongoDB Atlas"],
      features: [
        "Rule-based spending insights",
        "60fps charts",
        "Secure Keychain/Keystore login storage",
        "Offline-first sync that prevents duplicate records",
        "Android release cut by 47% (120 MB to 64 MB)",
      ],
      github: "https://github.com/ananthu-web/Expense-Tracker",
      live: "https://expense-tracker-xi-mauve-74.vercel.app",
      image: "/images/Screenshot 2026-04-09 at 3.46.12 PM.png",
    },
    {
      id: 104,
      title: "SportSpot",
      description: "Turf booking app with JWT login and slot reservation.",
      categories: ["MERN", "Frontend", "Backend"],
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      features: ["JWT login", "Slot reservation"],
      github: "https://github.com/ananthu-web/SportSpot",
      live: "https://sportspot-1.onrender.com",
      image: "/images/Screenshot 2025-12-10 at 10.04.09 AM.png",
    },
  ];

  const projects: Project[] = [
    {
      id: 1,
      title: "Gadget Store",
      description: "A full-featured e-commerce platform built with the MERN stack. Features include user authentication, product catalog, shopping cart, and secure checkout.",
      categories: ["Backend"],
      technologies: ["Node.js", "Express", "MongoDB", "Tailwind CSS"],
      features: [
        "User Authentication & Authorization",
        "Product Management System",
        "Shopping Cart Functionality",
        "Secure Payment Integration",
        "Admin Dashboard",
      ],
      github: "https://github.com/ananthu-web/Gadget-store.git",
      live: "https://mini-amazon-ten.vercel.app/",
      image: "/images/image.png",
    },
    {
      id: 2,
      title: "Netflix Clone",
      description: "A streaming platform clone replicating Netflix's UI and core functionality. Browse movies, view details, and enjoy a seamless viewing experience.",
      categories: ["Frontend"],
      technologies: ["React", "React Youtube", "TMDB API", "Firebase"],
      features: [
        "Movie & TV Show Browsing",
        "Dynamic Content Loading",
        "Responsive Design",
        "User Authentication",
        "Watchlist Feature",
      ],
      github: "https://github.com/ananthu-web/Netflixclone.git",
      live: "https://netflixclone-8iah.onrender.com",
      image: "/images/Screenshot 2025-12-16 at 11.46.01 AM.png",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A personal portfolio website showcasing my skills, projects, and experience as a full stack software engineer. Designed with a modern UI to highlight my technical expertise and development journey",
      categories: ["Frontend"],
      technologies: ["React", "JavaScript (ES6+)", "vite", "React Icons", "Render", "Git&GitHub"],
      features: [
        "Responsive Design",
        " Modern UI/UX",
        "Smooth Navigation",
        "Project Showcase",
        "Reusable React Components",
      ],
      github: "https://github.com/ananthu-web/Portfolio-main.git",
      live: "https://portfolio-main-5qok.onrender.com",
      image: "/images/image copy.png",
    },
    {
      id: 6,
      title: "Doorstep Mechanic",
      description: "An on-demand mechanic booking platform that connects users with certified mechanics for doorstep vehicle services and repairs.",
      categories: ["MERN"],
      technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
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

  const filteredFeatured = featuredProjects.filter(matchesFilter);
  const filteredProjects = projects.filter(matchesFilter);

  const externalLinkClass = "flex items-center justify-center gap-2";

  return (
    <section id="portfolio" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-display italic text-foreground mb-4">
            SELECTED WORKS
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === filter
                  ? "bg-primary text-primary-foreground neumorphic"
                  : "bg-card text-muted-foreground hover:text-foreground neumorphic hover:neumorphic-hover"
                }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Featured Projects */}
        {filteredFeatured.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
            {filteredFeatured.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-3xl p-8 neumorphic hover:neumorphic-hover transition-all flex flex-col"
              >
                {/* Visual */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-4 mb-6 neumorphic-inset">
                  <div className="bg-foreground/5 rounded-lg aspect-video flex items-center justify-center border-2 border-card overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <span className="text-3xl font-display font-bold text-primary px-4 text-center">
                        {project.title}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    Featured
                  </span>
                  {project.badge && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-accent/20 px-3 py-1 rounded-full">
                      <Lock size={12} aria-hidden="true" />
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-foreground mt-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                  {project.description}
                </p>

                <ul className="list-disc pl-5 mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground neumorphic-inset"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto pt-6">
                  {project.github && (
                    <Button asChild size="sm" variant="outline" className="flex-1 neumorphic hover:neumorphic-hover">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                        <Github size={16} />
                        GitHub
                      </a>
                    </Button>
                  )}
                  {project.live && (
                    <Button asChild size="sm" className="flex-1 neumorphic hover:neumorphic-hover">
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  {project.id === 102 &&
                    (OBSERA_PLAY_STORE_URL ? (
                      <Button asChild size="sm" className="flex-1 neumorphic hover:neumorphic-hover">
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
            <h3 className="text-center text-2xl font-display font-semibold text-foreground mb-8">
              More Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 neumorphic hover:neumorphic-hover transition-all"
                >
                  {/* Project Image */}
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-4 mb-6 neumorphic-inset">
                    <div className="bg-foreground/5 rounded-lg aspect-video flex items-center justify-center border-2 border-card">
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {project.categories[0]}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mt-3">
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
                          className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground neumorphic-inset"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-3 py-1 bg-background rounded-full text-xs font-medium text-muted-foreground neumorphic-inset">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <Button asChild size="sm" variant="outline" className="flex-1 neumorphic hover:neumorphic-hover">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                          <Github size={16} />
                          GitHub
                        </a>
                      </Button>
                      <Button asChild size="sm" className="flex-1 neumorphic hover:neumorphic-hover">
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
