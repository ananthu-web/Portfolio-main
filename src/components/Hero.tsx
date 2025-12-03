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

          {/* Right Content - Floating Skill Cards with Bubbles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center min-h-[350px]"
          >
            {/* Floating Bubbles in this area */}
            <div className="absolute top-0 left-8 w-16 h-16 rounded-full bg-gradient-to-br from-primary/25 to-primary/5 neumorphic animate-float" />
            <div className="absolute top-12 right-4 w-10 h-10 rounded-full bg-primary/20 animate-float" style={{ animationDelay: "0.5s" }} />
            <div className="absolute bottom-0 right-12 w-20 h-20 rounded-full border-4 border-primary/20 animate-float" style={{ animationDelay: "1s" }} />
            <div className="absolute bottom-16 left-0 w-8 h-8 rounded-full bg-accent/25 animate-float" style={{ animationDelay: "1.5s" }} />
            <div className="absolute top-1/3 left-1/2 w-6 h-6 rounded-full bg-primary/30 animate-float" style={{ animationDelay: "2s" }} />
            <div className="absolute top-2/3 right-1/4 w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 neumorphic animate-float" style={{ animationDelay: "2.5s" }} />

            {/* Floating Skill Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute top-8 left-16 bg-card px-6 py-3 rounded-2xl neumorphic z-10"
            >
              <p className="text-sm font-semibold text-primary">MERN Stack Developer</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-card px-6 py-3 rounded-2xl neumorphic z-10"
            >
              <p className="text-sm font-semibold text-accent">React JS Developer</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="absolute bottom-8 left-20 bg-card px-6 py-3 rounded-2xl neumorphic z-10"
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
