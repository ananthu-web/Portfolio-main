"use client";

import { useEffect, useState } from "react";
import { Mail, Globe, Linkedin, Download } from "lucide-react";
import { motion } from "framer-motion";

const ROTATING_TITLES = [
  "Full Stack Software Engineer",
  "React / Next.js Developer",
  "Node.js and PostgreSQL Engineer",
];

const STATS = [
  { value: "8,000+", label: "students managed" },
  { value: "416", label: "passing API tests" },
  { value: "2", label: "production ERPs" },
  { value: "183", label: "REST endpoints" },
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setTitleIndex((i) => (i + 1) % ROTATING_TITLES.length),
      3000
    );
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      
      {/* Floating Bubbles across entire hero */}
      <motion.div
        animate={{ x: [0, 150, -100, 200, 0], y: [0, -80, 120, -60, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 left-[10%] w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 neumorphic z-0"
      />
      <motion.div
        animate={{ x: [0, -200, 150, -100, 0], y: [0, 100, -80, 150, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-32 right-[15%] w-14 h-14 rounded-full bg-primary/25 z-0"
      />
      <motion.div
        animate={{ x: [0, 180, -120, 100, 0], y: [0, -120, 80, -100, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-32 right-[20%] w-24 h-24 rounded-full border-4 border-primary/20 z-0"
      />
      <motion.div
        animate={{ x: [0, -150, 200, -180, 0], y: [0, 80, -100, 120, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-40 left-[20%] w-10 h-10 rounded-full bg-accent/35 z-0"
      />
      <motion.div
        animate={{ x: [0, 100, -180, 150, 0], y: [0, -150, 100, -80, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[45%] left-[5%] w-16 h-16 rounded-full bg-gradient-to-br from-accent/25 to-accent/5 neumorphic z-0"
      />
      <motion.div
        animate={{ x: [0, -120, 180, -100, 0], y: [0, 120, -60, 100, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-[55%] right-[8%] w-8 h-8 rounded-full bg-primary/40 z-0"
      />
      <motion.div
        animate={{ x: [0, 200, -150, 180, 0], y: [0, -100, 150, -120, 0] }}
        transition={{ duration: 21, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute bottom-24 left-[40%] w-12 h-12 rounded-full bg-accent/20 z-0"
      />
      <motion.div
        animate={{ x: [0, -180, 100, -150, 0], y: [0, 60, -120, 80, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        className="absolute top-36 left-[50%] w-6 h-6 rounded-full bg-primary/50 z-0"
      />

      {/* Moving Skill Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          x: [0, 80, -60, 100, 0], 
          y: [0, -50, 80, -40, 0] 
        }}
        transition={{ 
          opacity: { duration: 0.6, delay: 0.5 },
          x: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 15, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-28 right-[25%] bg-card px-6 py-3 rounded-2xl neumorphic z-10"
      >
        <p className="text-sm font-semibold text-primary">Full Stack Software Engineer</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          x: [0, -100, 70, -80, 0], 
          y: [0, 60, -70, 50, 0] 
        }}
        transition={{ 
          opacity: { duration: 0.6, delay: 0.7 },
          x: { duration: 17, repeat: Infinity, ease: "easeInOut", delay: 1 },
          y: { duration: 17, repeat: Infinity, ease: "easeInOut", delay: 1 }
        }}
        className="absolute top-[50%] right-[10%] bg-card px-6 py-3 rounded-2xl neumorphic z-10"
      >
        <p className="text-sm font-semibold text-accent">React / Next.js Developer</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          x: [0, 90, -70, 60, 0], 
          y: [0, -40, 60, -50, 0] 
        }}
        transition={{ 
          opacity: { duration: 0.6, delay: 0.9 },
          x: { duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 },
          y: { duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }
        }}
        className="absolute bottom-32 right-[30%] bg-card px-6 py-3 rounded-2xl neumorphic z-10"
      >
        <p className="text-sm font-semibold text-foreground">Node.js &amp; PostgreSQL</p>
      </motion.div>
      
      <div className="container mx-auto px-4 z-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <p className="text-muted-foreground text-lg mb-2">Hello, I'm</p>
              <h1 className="text-6xl lg:text-7xl font-bold text-foreground mb-4">
                Ananthu Vinod
                <span className="block h-2 w-48 bg-gradient-to-r from-primary to-accent rounded-full mt-2" />
              </h1>
            </div>

            <p
              className="text-xl font-semibold text-primary min-h-[2rem]"
              aria-live="off"
            >
              {ROTATING_TITLES[titleIndex]}
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              I build and run production ERP systems end to end, from database design to Play Store release to Linux server.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/Ananthu_Vinod_NM_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium neumorphic hover:neumorphic-hover transition-all"
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="px-6 py-3 bg-card text-foreground rounded-full text-sm font-medium neumorphic hover:neumorphic-hover transition-all"
              >
                View Work
              </button>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="mailto:ananthuvinodjr11@gmail.com"
                className="flex items-center gap-2 px-4 py-2 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all text-sm"
              >
                <Mail size={16} className="text-primary" />
                <span className="text-foreground">ananthuvinodjr11@gmail.com</span>
              </a>
              
              <a
                href="https://www.linkedin.com/in/ananthu-vinod-a35063335"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-primary" />
              </a>
              
              <a
                href="https://github.com/ananthu-web"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all"
                aria-label="GitHub"
              >
                <Globe size={20} className="text-primary" />
              </a>
            </div>

            {/* Stat counters */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-xl">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card rounded-2xl px-3 py-4 neumorphic text-center"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-bold text-primary">{stat.value}</dd>
                  <p className="text-xs text-muted-foreground mt-1" aria-hidden="true">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Empty space for balance */}
          <div className="hidden lg:block" />
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll to about section"
          >
            <span className="text-xs">Scroll Down</span>
            <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-current rounded-full"
              />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
