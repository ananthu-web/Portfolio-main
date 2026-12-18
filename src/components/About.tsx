"use client";

import { motion } from "framer-motion";
import { Connector, PillTag, SectionHeading } from "./BoardElements";

/* part: show only one piece (used by the hero's cards); omitted, show all */
const About = ({ embedded = false, part }: { embedded?: boolean; part?: "bio" | "experience" | "education" }) => {
  const show = (p: "bio" | "experience" | "education") => !part || part === p;
  const left = show("bio") || show("education");
  const right = show("experience");
  const experience = {
    year: "Feb 2026 to Present",
    location: "Calicut, Kerala",
    title: "Full Stack Software Developer",
    company: "D-AIDE Global Careers LLP",
    subsidiaries: "Subsidiaries: XY-NEX Learning & Alans Academy",
    projects: [
      {
        name: "Obsera",
        subtitle: "Enterprise HR, CRM & Accounting ERP (Web & Android)",
        role: "I was the sole developer.",
        points: [
          "Built a 3-app ERP (React 19 web, React Native Android, Node/Express API) with 55 data models, about 100 endpoints and 6 roles across five subsidiary brands.",
          "It manages 8,000+ students in production: admissions, documents, payments and EMIs, plus HR, attendance, payroll and sales.",
          "Built a double-entry accounting suite with financial reports, a 13-week cash forecast and automated risk alerts.",
          "Migrated about 6,000 legacy student records and their documents with a custom importer.",
          "Published the Android employee app on the Google Play Store, with GPS geo-fenced attendance and push notifications.",
        ],
      },
      {
        name: "D-AIDE Nexus",
        subtitle: "Learning Support Centre ERP",
        role: "I co-architected it in a team of 2.",
        points: [
          "Built a TypeScript monorepo (Next.js 16, Express 5, BullMQ) covering admissions, documents, fees and university processing across 76 tables, 183 REST endpoints and 3 roles.",
          "Wrote 416 passing API tests (Vitest, Supertest), including concurrency and payment edge cases.",
          "Built Razorpay payments with webhook verification, safe refunds and an append-only ledger.",
          "Automated bank reconciliation from PDF, Excel and CSV statements, matched by UTR and amount.",
          "Built a receipt OCR pipeline (PaddleOCR, Tesseract.js) that read 34 of 34 test receipts correctly.",
          "Secured it with Redis sessions, signed Backblaze B2 document links and full audit trails.",
        ],
      },
      {
        name: "Infrastructure & performance",
        subtitle: "Both projects",
        role: "",
        points: [
          "Moved both production backends from Render to a self-managed Ubuntu VPS (Nginx, PM2, Let's Encrypt SSL), eliminating cold starts.",
          "Fixed N+1 queries and memory leaks in production, and added health checks and graceful shutdown.",
        ],
      },
    ],
  };

  const facts: [string, string][] = [
    ["Location", "Calicut, Kerala, India"],
    [
      "Currently",
      "Full Stack Software Developer at D-AIDE Global Careers LLP (XY-NEX Learning & Alans Academy), since Feb 2026",
    ],
    ["Education", "BCom Computer Application, Peekay CICS, 2021 to 2024"],
    ["Certified", "NSDC Advanced MERN Stack Development, Avodha EduTech, 2025"],
    ["Open to", "Full-time roles in India and the Gulf"],
  ];

  const education = [
    {
      period: "Jun 2021 to Mar 2024",
      title: "Bachelor of Commerce (BCom), Computer Application",
      place: "Peekay CICS, Mathara, Calicut, Kerala",
    },
    {
      period: "Jun 2019 to Mar 2021",
      title: "Higher Secondary, Commerce with Computer Application",
      place: "Pantheerankavu Higher Secondary School, Calicut, Kerala",
    },
  ];

  const certifications = [
    {
      period: "Jun 2025 to Dec 2025",
      title: "NSDC Certified Advanced MERN Stack Development",
      place: "Avodha EduTech Pvt. Ltd., Calicut",
    },
    {
      period: "2020",
      title: "DECO (Data Entry & Computer Operator)",
      place: "CR&DC IT Academy (ISO 9001:2000 certified)",
    },
  ];

  return (
    <section id="about" className={`${embedded ? "" : "py-24"} relative overflow-hidden`}>
      <div className={embedded ? "" : "container mx-auto px-4"}>
        <div className={`grid ${left && right ? "lg:grid-cols-2" : ""} rounded-3xl overflow-hidden border border-border`}>
          {/* Left panel */}
          {left && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative p-8 md:p-12 bg-card bg-wireframe space-y-14"
          >
            {show("bio") && (
            <div className="space-y-6">
              {!embedded && <SectionHeading>About Me</SectionHeading>}
              <PillTag>Bio</PillTag>
              <p className="text-foreground/90 leading-relaxed">
                I&apos;m <strong className="text-foreground">Ananthu Vinod NM</strong>, a Full Stack Software Developer from Calicut, Kerala. I build and run production ERP systems end to end, from database design to Play Store release to Linux server.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                I co-architected D-AIDE Nexus and single-handedly built Obsera, two enterprise ERPs that manage 8,000+ students with their admissions, documents, payments and EMIs. My strengths are payments and reconciliation, double-entry accounting, OCR, background jobs, data migration and VPS deployment, backed by 416 passing API tests.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I work across the stack with Next.js, React, React Native, Node.js, TypeScript, PostgreSQL and MongoDB. Outside code, I enjoy sports and investing, which keep me thinking strategically.
              </p>
            </div>
            )}

            {/* quick facts */}
            {show("bio") && (
            <div className="space-y-6">
              <SectionHeading as="h3" size="md">Quick Facts</SectionHeading>
              <dl className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-4 text-sm">
                {facts.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="label-spaced text-xs pt-0.5">{k}</dt>
                    <dd className="text-foreground/90">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            )}

            {show("education") && (
            <>
            <p className="text-foreground/90 leading-relaxed text-lg max-w-2xl">
              A commerce and computer application background, which gives me a business view of the software I build, plus certified MERN stack training.
            </p>
            <div className="space-y-6">
              <SectionHeading as="h3" size="md">{embedded ? "Degree" : "Education"}</SectionHeading>
              <ul className="space-y-6">
                {education.map((item) => (
                  <li key={item.title}>
                    <p className="label-spaced text-xs mb-1.5">· {item.period}</p>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.place}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <SectionHeading as="h3" size="md">Certifications</SectionHeading>
              <ul className="space-y-6">
                {certifications.map((item) => (
                  <li key={item.title}>
                    <p className="label-spaced text-xs mb-1.5">· {item.period}</p>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.place}</p>
                  </li>
                ))}
              </ul>
            </div>
            </>
            )}
          </motion.div>
          )}

          {/* Right panel */}
          {right && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="p-8 md:p-12 bg-background space-y-8"
          >
            {!embedded && <SectionHeading>Work Experience</SectionHeading>}

            <p className="label-spaced text-sm">· {experience.year} · {experience.location}</p>

            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-foreground">{experience.company}</span>
                <Connector />
                <span className="text-foreground/90">{experience.title}</span>
              </div>
              <p className="text-sm text-muted-foreground">{experience.subsidiaries}</p>
            </div>

            <div className="space-y-8 border-l border-border pl-6">
              {experience.projects.map((project) => (
                <div key={project.name} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.85rem] top-1.5 w-2.5 h-2.5 rounded-full bg-primary"
                  />
                  <h4 className="font-display text-base font-bold uppercase tracking-wide text-foreground">
                    {project.name}
                  </h4>
                  {project.subtitle && (
                    <p className="text-sm text-primary/90 mt-0.5">{project.subtitle}</p>
                  )}
                  {project.role && (
                    <p className="text-sm text-foreground/80 mt-1 italic">{project.role}</p>
                  )}
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground leading-relaxed">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-foreground/40 mt-px">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
