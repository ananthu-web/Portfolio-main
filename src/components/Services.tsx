"use client";

import { motion } from "framer-motion";
import { Layers, Landmark, Rocket } from "lucide-react";
import { SectionHeading } from "./BoardElements";

const Services = ({ embedded = false }: { embedded?: boolean }) => {
  const services = [
    {
      icon: <Layers className="w-10 h-10 text-primary" />,
      title: "Full Stack Product Development",
      description: "Next.js / React front ends with Node.js, Express and PostgreSQL or MongoDB back ends.",
    },
    {
      icon: <Landmark className="w-10 h-10 text-primary" />,
      title: "ERP, Payments & Accounting Systems",
      description: "Razorpay, reconciliation, double-entry ledgers, reports.",
    },
    {
      icon: <Rocket className="w-10 h-10 text-primary" />,
      title: "Deployment & Performance",
      description: "VPS setup with Nginx, PM2 and SSL, plus production debugging.",
    },
  ];

  return (
    <section id="services" className={`relative overflow-hidden ${embedded ? "" : "py-24 bg-card bg-wireframe border-y border-border"}`}>
      <div className={embedded ? "" : "container mx-auto px-4"}>
        {!embedded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 space-y-4"
        >
          <SectionHeading>Services</SectionHeading>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Services tailored to help you reach new heights
          </p>
        </motion.div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative bg-background rounded-2xl p-8 neumorphic neumorphic-hover group"
            >
              <span className="absolute top-6 right-6 font-display text-4xl font-extrabold text-foreground/10 group-hover:text-primary/30 transition-colors">
                0{index + 1}
              </span>
              <div className="mb-6">{service.icon}</div>
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              <div className="mt-6 w-10 h-0.5 bg-primary group-hover:w-20 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
