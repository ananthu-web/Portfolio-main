import { Mail, Globe, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      
      <div className="container mx-auto px-4">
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
                ANANTHU
                <span className="block h-2 w-48 bg-gradient-to-r from-primary to-accent rounded-full mt-2" />
              </h1>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              A passionate MERN Stack Developer who crafts modern, responsive web experiences. 
              I blend creativity with code, bringing ideas to life through technology, sports, and strategic thinking.
            </p>

            {/* Contact Info */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href="mailto:ananthuvinodjr11@gmail.com"
                className="flex items-center gap-2 px-4 py-2 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all text-sm"
              >
                <Mail size={16} className="text-primary" />
                <span className="text-foreground">ananthuvinodjr11@gmail.com</span>
              </a>
              
              <a
                href="https://www.linkedin.com/in/ananthu-vinod-nm-a35063335"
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
          </motion.div>

          {/* Right Content - Moving Skill Cards with Bubbles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center min-h-[350px]"
          >
            {/* Moving Bubbles */}
            <motion.div
              animate={{ x: [0, 50, -30, 20, 0], y: [0, -40, 30, -20, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 left-8 w-16 h-16 rounded-full bg-gradient-to-br from-primary/25 to-primary/5 neumorphic"
            />
            <motion.div
              animate={{ x: [0, -40, 60, -20, 0], y: [0, 50, -30, 40, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-12 right-8 w-10 h-10 rounded-full bg-primary/30"
            />
            <motion.div
              animate={{ x: [0, 30, -50, 40, 0], y: [0, -60, 20, -40, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-4 right-16 w-20 h-20 rounded-full border-4 border-primary/20"
            />
            <motion.div
              animate={{ x: [0, -60, 40, -30, 0], y: [0, 30, -50, 20, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-20 left-4 w-8 h-8 rounded-full bg-accent/30"
            />
            <motion.div
              animate={{ x: [0, 40, -20, 50, 0], y: [0, -30, 60, -40, 0] }}
              transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute top-1/3 left-1/3 w-6 h-6 rounded-full bg-primary/40"
            />
            <motion.div
              animate={{ x: [0, -30, 50, -40, 0], y: [0, 40, -20, 50, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
              className="absolute top-2/3 right-1/3 w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 neumorphic"
            />

            {/* Moving Skill Cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                x: [0, 30, -20, 15, 0], 
                y: [0, -25, 20, -15, 0] 
              }}
              transition={{ 
                opacity: { duration: 0.6, delay: 0.5 },
                x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute top-8 left-12 bg-card px-6 py-3 rounded-2xl neumorphic z-10"
            >
              <p className="text-sm font-semibold text-primary">MERN Stack Developer</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                x: [0, -25, 35, -20, 0], 
                y: [0, 30, -25, 20, 0] 
              }}
              transition={{ 
                opacity: { duration: 0.6, delay: 0.7 },
                x: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 },
                y: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }
              }}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-card px-6 py-3 rounded-2xl neumorphic z-10"
            >
              <p className="text-sm font-semibold text-accent">React JS Developer</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                x: [0, 20, -30, 25, 0], 
                y: [0, -20, 30, -15, 0] 
              }}
              transition={{ 
                opacity: { duration: 0.6, delay: 0.9 },
                x: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 },
                y: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }
              }}
              className="absolute bottom-8 left-16 bg-card px-6 py-3 rounded-2xl neumorphic z-10"
            >
              <p className="text-sm font-semibold text-foreground">Full Stack Dev</p>
            </motion.div>
          </motion.div>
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
