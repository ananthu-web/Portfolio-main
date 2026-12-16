"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2, Award } from "lucide-react";

const About = () => {
  const experience = {
    year: "Feb 2026 - Present",
    title: "Full Stack Software Engineer",
    company: "D-AIDE Global Careers LLP",
    subsidiaries: "Subsidiaries: XY-NEX Learning & Alans Academy",
    projects: [
      {
        name: "D-AIDE Nexus",
        subtitle: "Learning Support Centre ERP (Next.js, TypeScript, PostgreSQL)",
        points: [
          "Co-architected a TypeScript monorepo (Next.js 16, Express 5, BullMQ) automating admissions, documents, fees and university processing across 76 tables, 183 REST endpoints and 3 roles.",
          "Wrote 416 passing API tests (Vitest, Supertest).",
          "Built Razorpay payments with webhook verification, safe refunds and an append-only ledger.",
          "Automated bank reconciliation from PDF, Excel and CSV statements, matched by UTR and amount.",
          "Built a receipt OCR pipeline (PaddleOCR, Tesseract.js) that read 34 of 34 test receipts correctly.",
        ],
      },
      {
        name: "Obsera",
        subtitle: "Enterprise HR, CRM & Accounting ERP (Web and Android)",
        points: [
          "Engineered a 3-app ERP (React 19 web, React Native Android, Node/Express API) with 55 data models, about 100 endpoints and 6 roles across five subsidiary brands. Manages 8,000+ students in production.",
          "Built a double-entry accounting suite with financial reports, a 13-week cash forecast and automated risk alerts.",
          "Migrated about 6,000 legacy student records and their documents with a custom importer.",
          "Published the Android employee app on the Google Play Store with GPS geo-fenced attendance and push notifications.",
        ],
      },
      {
        name: "Infrastructure",
        subtitle: "",
        points: [
          "Moved both production backends from Render to a self-managed Ubuntu VPS (Nginx, PM2, Let's Encrypt SSL), eliminating cold starts.",
          "Fixed N+1 queries and memory leaks in production.",
        ],
      },
    ],
  };

  const education = [
    {
      period: "Jun 2021 - Mar 2024",
      title: "Bachelor of Commerce (BCom), Computer Application",
      place: "Peekay CICS, Mathara, Calicut",
    },
    {
      period: "Jun 2019 - Mar 2021",
      title: "Higher Secondary, Commerce with Computer Application",
      place: "Pantheerankavu Higher Secondary School, Calicut",
    },
  ];

  const certifications = [
    {
      period: "Jun 2025 - Dec 2025",
      title: "NSDC Certified Advanced MERN Stack Development",
      place: "Avodha EduTech Pvt. Ltd., Calicut",
    },
    {
      period: "2020",
      title: "DECO (Data Entry & Computer Operator)",
      place: "CR&DC IT Academy",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-display text-foreground mb-4 flex items-center justify-center gap-4">
            <span className="text-primary">✦</span>
            ABOUT ME
            <span className="text-primary">✦</span>
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="max-w-4xl mx-auto">
          {/* Bio & Experience */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            {/* Bio Section */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">BIO</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I'm a Full Stack Software Engineer who builds and runs production ERP systems end to end. I co-architected D-AIDE Nexus and single-handedly built Obsera, two enterprise ERPs that manage 8,000+ students with their admissions, documents, payments and EMIs. I'm strong in payments and reconciliation, double-entry accounting, OCR, background jobs, data migration and VPS deployment, backed by 416 passing API tests. Outside code I enjoy sports and investing, which keep me thinking strategically.
              </p>
            </div>

            {/* Education Section */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">EDUCATION</h3>
              </div>
              <div className="space-y-5">
                {education.map((item) => (
                  <div key={item.title}>
                    <p className="text-sm text-primary font-semibold">{item.period}</p>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.place}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">CERTIFICATIONS</h3>
              </div>
              <div className="space-y-5">
                {certifications.map((item) => (
                  <div key={item.title}>
                    <p className="text-sm text-primary font-semibold">{item.period}</p>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.place}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">EXPERIENCE</h3>
              </div>
              <div className="relative pl-8 border-l-2 border-primary/30">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                <p className="text-sm text-primary font-semibold mb-1">{experience.year}</p>
                <h4 className="text-lg font-bold text-foreground mb-1">{experience.title}</h4>
                <p className="text-sm text-foreground font-medium">{experience.company}</p>
                <p className="text-sm text-muted-foreground mb-4">{experience.subsidiaries}</p>
                <div className="space-y-5">
                  {experience.projects.map((project) => (
                    <div key={project.name}>
                      <h5 className="font-semibold text-foreground">{project.name}</h5>
                      {project.subtitle && (
                        <p className="text-sm text-muted-foreground mb-2">{project.subtitle}</p>
                      )}
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground leading-relaxed mt-1">
                        {project.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
