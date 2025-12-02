import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "MERN", "Frontend", "Backend"];

  const project = {
    id: 1,
    title: "Gadget Store",
    description: "A full-featured e-commerce platform built with the MERN stack. Features include user authentication, product catalog, shopping cart, and secure checkout.",
    category: "MERN",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    features: [
      "User Authentication & Authorization",
      "Product Management System",
      "Shopping Cart Functionality",
      "Secure Payment Integration",
      "Admin Dashboard",
    ],
    github: "https://github.com/ananthu-web",
    image: "/placeholder.svg",
  };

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
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground neumorphic"
                  : "bg-card text-muted-foreground hover:text-foreground neumorphic hover:neumorphic-hover"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-card rounded-3xl p-8 lg:p-12 neumorphic">
            {/* Project Image with Device Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 neumorphic-inset">
                <div className="bg-foreground/5 rounded-xl aspect-video flex items-center justify-center border-4 border-card shadow-soft">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
              {/* Mobile Mockup Overlay */}
              <div className="absolute -bottom-6 -right-6 w-32 h-48 bg-card rounded-2xl p-2 neumorphic hidden lg:block">
                <div className="w-full h-full bg-foreground/5 rounded-xl border-2 border-card" />
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-background rounded-full text-xs font-medium text-foreground neumorphic-inset"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="text-primary mt-1">✦</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4">
                <Button
                  asChild
                  className="neumorphic hover:neumorphic-hover"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github size={18} />
                    View on GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* More Projects Coming Soon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground text-lg">
            More amazing projects coming soon...
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
