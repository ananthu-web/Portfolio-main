import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase, TrendingUp, Dumbbell } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate developer combining technology with strategy
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          <motion.div
            variants={itemVariants}
            className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
          >
            <h3 className="text-2xl font-display font-semibold mb-4 text-foreground">Who I Am</h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm Ananthu Vinod NM, a MERN stack developer passionate about coding, sports, and investing. 
              My journey combines technology and strategy, both in web development and trading. I believe in 
              building applications that are not only functional but also deliver exceptional user experiences.
            </p>
            <div className="flex gap-4 mt-6">
              <div className="flex items-center gap-2 text-sm">
                <Dumbbell className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Sports Enthusiast</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">Trading & Investing</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
          >
            <h3 className="text-2xl font-display font-semibold mb-4 text-foreground">My Philosophy</h3>
            <p className="text-muted-foreground leading-relaxed">
              I approach web development with the same strategic mindset I apply to investing and sports. 
              Every line of code is an opportunity to optimize, every project a chance to innovate. 
              I'm driven by continuous learning and the pursuit of excellence in everything I do.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/20 rounded-lg">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold text-foreground">Education</h3>
            </div>
            <div className="space-y-2">
              <p className="text-lg font-semibold text-foreground">Bachelor of Commerce in Computer Application</p>
              <p className="text-muted-foreground">B.Com (Computer Application)</p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-secondary/10 to-primary/10 backdrop-blur-sm border border-secondary/20 rounded-2xl p-8 hover:border-secondary/50 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-secondary/20 rounded-lg">
                <Briefcase className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-display font-semibold text-foreground">Experience</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-lg font-semibold text-foreground">Food Supervisor</p>
                <p className="text-muted-foreground">Xylem • 1 year</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">Billing Assistant</p>
                <p className="text-muted-foreground">Two Wholesale Shops • 6 months</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
