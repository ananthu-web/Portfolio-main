import { motion } from "framer-motion";
import { Code, Database, Layers } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Code className="w-12 h-12 text-primary" />,
      title: "Frontend Development",
      description: "Creating beautiful, responsive user interfaces with React, modern CSS frameworks, and attention to detail that brings designs to life.",
    },
    {
      icon: <Database className="w-12 h-12 text-primary" />,
      title: "Backend Development",
      description: "Building robust server-side applications with Node.js, Express, and MongoDB, ensuring scalability and performance.",
    },
    {
      icon: <Layers className="w-12 h-12 text-primary" />,
      title: "Full Stack Solutions",
      description: "End-to-end web application development using the complete MERN stack, from concept to deployment and maintenance.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-card/30 relative overflow-hidden">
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
            SERVICES
            <span className="text-primary">✦</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Services tailored to help you reach new heights
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-background rounded-3xl p-8 neumorphic hover:neumorphic-hover transition-all group"
            >
              {/* Icon */}
              <div className="mb-6 transform group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Decorative Element */}
              <div className="mt-6 w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
