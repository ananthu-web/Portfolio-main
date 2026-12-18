"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "./BoardElements";
import { Database, Server, Globe, Code2, Layers, Smartphone, Plug, Cloud, FlaskConical, Atom, Braces } from "lucide-react";

const Skills = ({ embedded = false }: { embedded?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillGroups = [
    {
      icon: Code2,
      name: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
      icon: Globe,
      name: "Frontend",
      items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "TanStack Query/Table", "React Hook Form", "Zustand", "Framer Motion", "GSAP", "Recharts"],
    },
    {
      icon: Smartphone,
      name: "Mobile",
      items: ["React Native (Expo)", "NativeWind", "Reanimated", "Firebase Cloud Messaging"],
    },
    {
      icon: Server,
      name: "Backend",
      items: ["Node.js", "Express", "REST APIs", "Zod", "BullMQ", "Socket.IO", "JWT", "Redis sessions", "Helmet", "rate limiting"],
    },
    {
      icon: Database,
      name: "Databases",
      items: ["PostgreSQL", "Drizzle ORM", "MongoDB (Mongoose, Atlas)", "Redis"],
    },
    {
      icon: Plug,
      name: "Integrations",
      items: ["Razorpay", "PaddleOCR", "Tesseract.js", "AWS S3 / Backblaze B2", "ExcelJS", "PDFKit"],
    },
    {
      icon: Cloud,
      name: "DevOps",
      items: ["Ubuntu Linux VPS", "Nginx", "PM2", "Let's Encrypt SSL", "Vercel", "Render", "Google Play Console", "Git", "GitHub"],
    },
    {
      icon: FlaskConical,
      name: "Testing",
      items: ["Vitest", "Supertest", "Playwright"],
    },
    {
      icon: Layers,
      name: "Concepts",
      items: ["System Design", "RBAC", "Double-Entry Accounting", "Data Migration", "Idempotency", "Offline-First Sync", "Audit Logging", "API Security"],
    },
  ];

  /* the six I reach for most: a highlighted row above the groups */
  const topSkills = [
    { name: "Next.js", icon: Layers },
    { name: "React", icon: Atom },
    { name: "React Native", icon: Smartphone },
    { name: "Node.js", icon: Server },
    { name: "TypeScript", icon: Braces },
    { name: "PostgreSQL", icon: Database },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className={`${embedded ? "" : "py-24"} relative overflow-hidden`}>
      <div className={`${embedded ? "" : "container mx-auto px-4"} relative z-10`} ref={ref}>
        {!embedded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 space-y-4"
        >
          <SectionHeading>Skills</SectionHeading>
          <p className="text-muted-foreground text-lg max-w-2xl">
            The tools I use to design, build, test and ship production systems
          </p>
        </motion.div>
        )}

        {/* Top skills */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          aria-label="Top skills"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10"
        >
          {topSkills.map((t) => (
            <li
              key={t.name}
              className="flex flex-col items-center gap-3 rounded-2xl bg-primary text-primary-foreground px-4 py-6 text-center"
            >
              <t.icon className="w-7 h-7" aria-hidden="true" strokeWidth={2.2} />
              <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">{t.name}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.name}
              variants={itemVariants}
              className="group p-7 border-r border-b border-border hover:bg-card transition-colors"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="p-2.5 bg-foreground rounded-lg group-hover:bg-primary transition-colors">
                  <group.icon className="w-5 h-5 text-background" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold uppercase tracking-wider text-foreground">
                  {group.name}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-foreground/85">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 space-y-6"
        >
          <SectionHeading as="h3" size="md">Additional Strengths</SectionHeading>
          <div className="flex flex-wrap gap-3">
            {["Problem Solving", "Ownership", "Teamwork", "Adaptability", "Communication", "Strategic Thinking"].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.08 }}
                className="px-5 py-2 border-2 border-foreground/80 rounded-full font-display text-xs font-bold uppercase tracking-[0.15em] hover:border-primary hover:text-primary transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
