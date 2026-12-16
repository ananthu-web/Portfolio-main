"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Database, Server, Globe, Code2, Layers, Smartphone, Plug, Cloud, FlaskConical } from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillGroups = [
    {
      icon: Code2,
      name: "Languages",
      color: "from-primary to-secondary",
      items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
      icon: Globe,
      name: "Frontend",
      color: "from-secondary to-accent",
      items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "TanStack Query/Table", "React Hook Form", "Zustand", "Framer Motion", "GSAP", "Recharts"],
    },
    {
      icon: Smartphone,
      name: "Mobile",
      color: "from-accent to-primary",
      items: ["React Native (Expo)", "NativeWind", "Reanimated", "Firebase Cloud Messaging"],
    },
    {
      icon: Server,
      name: "Backend",
      color: "from-primary to-accent",
      items: ["Node.js", "Express", "REST APIs", "Zod", "BullMQ", "Socket.IO", "JWT", "Redis sessions", "Helmet", "Rate limiting"],
    },
    {
      icon: Database,
      name: "Databases",
      color: "from-secondary to-primary",
      items: ["PostgreSQL", "Drizzle ORM", "MongoDB (Mongoose, Atlas)", "Redis"],
    },
    {
      icon: Plug,
      name: "Integrations",
      color: "from-accent to-secondary",
      items: ["Razorpay", "PaddleOCR", "Tesseract.js", "AWS S3 / Backblaze B2", "ExcelJS", "PDFKit"],
    },
    {
      icon: Cloud,
      name: "DevOps",
      color: "from-primary to-secondary",
      items: ["Ubuntu Linux VPS", "SSH", "Nginx", "PM2", "Let's Encrypt SSL", "Vercel", "Render", "Google Play Console", "Git", "GitHub"],
    },
    {
      icon: FlaskConical,
      name: "Testing",
      color: "from-secondary to-accent",
      items: ["Vitest", "Supertest", "Playwright"],
    },
    {
      icon: Layers,
      name: "Concepts",
      color: "from-accent to-primary",
      items: ["System Design", "RBAC", "Double-Entry Accounting", "Data Migration", "Idempotency", "Offline-First Sync", "Audit Logging", "API Security"],
    },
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
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-background" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Technical <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The tools I use to design, build, test and ship production systems
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.name}
              variants={itemVariants}
              className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/50 transition-all overflow-hidden"
            >
              {/* Glow Effect on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 bg-gradient-to-br ${group.color} rounded-lg`}>
                    <group.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">{group.name}</h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm text-foreground hover:bg-primary/20 hover:border-primary/40 transition-all cursor-default"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-display font-semibold mb-6 text-foreground">Additional Strengths</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Problem Solving", "Teamwork", "Adaptability", "Communication", "Strategic Thinking"].map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="px-6 py-3 bg-primary/10 border border-primary/20 rounded-full text-foreground font-medium hover:bg-primary/20 hover:border-primary/40 transition-all cursor-default"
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
