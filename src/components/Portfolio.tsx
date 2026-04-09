import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "MERN", "Frontend", "Backend"];

  const projects = [
    {
      id: 1,
      title: "Gadget Store",
      description: "A full-featured e-commerce platform built with the MERN stack. Features include user authentication, product catalog, shopping cart, and secure checkout.",
      category: "Backend",
      technologies: ["Node.js", "Express", "MongoDB", "Tailwind CSS"],
      features: [
        "User Authentication & Authorization",
        "Product Management System",
        "Shopping Cart Functionality",
        "Secure Payment Integration",
        "Admin Dashboard",
      ],
      github: "https://github.com/ananthu-web/Gadget-store.git",
      live: "https://mini-amazon-ten.vercel.app/",
      image: "/images/image.png",
    },
    {
      id: 2,
      title: "Netflix Clone",
      description: "A streaming platform clone replicating Netflix's UI and core functionality. Browse movies, view details, and enjoy a seamless viewing experience.",
      category: "Frontend",
      technologies: ["React", "React Youtube", "TMDB API", "Firebase"],
      features: [
        "Movie & TV Show Browsing",
        "Dynamic Content Loading",
        "Responsive Design",
        "User Authentication",
        "Watchlist Feature",
      ],
      github: "https://github.com/ananthu-web/Netflixclone.git",
      live: "https://netflixclone-8iah.onrender.com",
      image: "/images/Screenshot 2025-12-16 at 11.46.01 AM.png",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A personal portfolio website showcasing my skills, projects, and experience as a MERN stack developer. Designed with a modern UI to highlight my technical expertise and development journey",
      category: "Frontend",
      technologies: ["React", "JavaScript (ES6+)", "vite", "React Icons", "Render", "Git&GitHub"],
      features: [
        "Responsive Design",
        " Modern UI/UX",
        "Smooth Navigation",
        "Project Showcase",
        "Reusable React Components",
      ],
      github: "https://github.com/ananthu-web/Portfolio-main.git",
      live: "https://portfolio-main-5qok.onrender.com",
      image: "/images/image copy.png",
    },
    {
      id: 4,
      title: "SportSpot",
      description: "A sports court booking application that allows users to find, book, and manage sports facility reservations with ease.",
      category: "MERN",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      features: [
        "Court Search & Filtering",
        "Real-time Availability",
        "Booking Management",
        "Payment Integration",
        "User Reviews & Ratings",
      ],
      github: "https://github.com/ananthu-web/SportSpot.git",
      live: "https://sportspot-1.onrender.com",
      image: "/images/Screenshot 2025-12-10 at 10.04.09 AM.png",
    },
    {
      id: 5,
      title: "Expense Tracker",
      description: "A modern expense tracking web application that helps users manage income and expenses, analyze spending, and improve financial habits.",
      category: "MERN",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      features: [
        "Add & Manage Expenses and Income",
        "Monthly Expense & Income Tracking",
        "Category-wise Expense Analysis",
        "Dashboard with Insights",
        "Calendar View for Daily Tracking",
        "Dark Mode / Light Mode",
        "Custom Categories (Other Option)",
        "AI-like Smart Suggestions",
      ],
      github: "https://github.com/ananthu-web/Expense-Tracker",
      live: "https://expense-tracker-xi-mauve-74.vercel.app/",
      image: "/images/Screenshot 2026-04-09 at 3.46.12 PM.png",
    },

    {
      id: 6,
      title: "Doorstep Mechanic",
      description: "An on-demand mechanic booking platform that connects users with certified mechanics for doorstep vehicle services and repairs.",
      category: "MERN",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
      features: [
        "Real-time Mechanic Tracking",
        "Service Booking System",
        "In-app Chat Support",
        "Payment Integration",
        "Service History & Invoices",
      ],
      github: "https://github.com/ananthu-web",
      live: "https://doorstep-mechanic-demo.vercel.app",
      image: "https://www.shutterstock.com/image-illustration/coming-soon-black-color-background-600nw-2659927991.jpg",
    },

  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(project => project.category === activeFilter);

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
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === filter
                  ? "bg-primary text-primary-foreground neumorphic"
                  : "bg-card text-muted-foreground hover:text-foreground neumorphic hover:neumorphic-hover"
                }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 neumorphic hover:neumorphic-hover transition-all"
            >
              {/* Project Image */}
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-4 mb-6 neumorphic-inset">
                <div className="bg-foreground/5 rounded-lg aspect-video flex items-center justify-center border-2 border-card">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mt-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground neumorphic-inset"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-background rounded-full text-xs font-medium text-muted-foreground neumorphic-inset">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="flex-1 neumorphic hover:neumorphic-hover"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className="flex-1 neumorphic hover:neumorphic-hover"
                  >
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
