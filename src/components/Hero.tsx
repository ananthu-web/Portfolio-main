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
        <p className="text-sm font-semibold text-primary">MERN Stack Developer</p>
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
        <p className="text-sm font-semibold text-accent">React JS Developer</p>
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
        <p className="text-sm font-semibold text-foreground">Full Stack Dev</p>
      </motion.div>
      
      <div className="container mx-auto px-4 z-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Photo Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start order-2 lg:order-1"
          >
            {/* Photo Container with floating elements around it */}
            <div className="relative">
              {/* Main Photo */}
              <div className="w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden neumorphic border-4 border-card relative z-10">
                <img
                  src="/src/assets/profile-photo.jpg"
                  alt="Ananthu"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative ring */}
              <div className="absolute inset-0 w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border-2 border-primary/20 scale-110" />
              <div className="absolute inset-0 w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border border-accent/10 scale-125" />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-1 lg:order-2"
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
