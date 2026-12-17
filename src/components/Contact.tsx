"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
import { SectionHeading } from "./BoardElements";

const Contact = ({ embedded = false }: { embedded?: boolean }) => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        'service_txte4eb',
        'template_gj7ycu8',
        e.currentTarget,
        { publicKey: 'R0mwegvFWaA8mZ5ph' }
      );
      
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5 text-primary" />,
      label: "Email",
      value: "ananthuvinodjr11@gmail.com",
      href: "mailto:ananthuvinodjr11@gmail.com",
    },
    {
      icon: <Phone className="w-5 h-5 text-primary" />,
      label: "Phone",
      value: "+91 9656121945",
      href: "tel:+919656121945",
    },
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      label: "Location",
      value: "Calicut (Kozhikode), Kerala, India",
      href: "https://www.google.com/maps/search/?api=1&query=Calicut+Kozhikode+Kerala+India",
    },
    {
      icon: <Linkedin className="w-5 h-5 text-primary" />,
      label: "LinkedIn",
      value: "ananthu-vinod-a35063335",
      href: "https://www.linkedin.com/in/ananthu-vinod-a35063335",
    },
    {
      icon: <Github className="w-5 h-5 text-primary" />,
      label: "GitHub",
      value: "ananthu-web",
      href: "https://github.com/ananthu-web",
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
    <section id="contact" className={`${embedded ? "" : "py-24"} relative overflow-hidden`}>
      <div className={`${embedded ? "" : "container mx-auto px-4"} relative z-10`} ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          
        >
          {!embedded && (
          <div className="mb-14 space-y-4">
            <motion.div variants={itemVariants}>
              <SectionHeading>Contact</SectionHeading>
            </motion.div>
            <motion.p variants={itemVariants} className="text-muted-foreground text-lg max-w-2xl">
              Have a project in mind? Let's work together to bring your ideas to life.
            </motion.p>
          </div>
          )}

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={containerVariants} className="space-y-3">
              <p className="label-spaced text-xs mb-2">· Reach me at</p>
              
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  variants={itemVariants}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 bg-card rounded-xl neumorphic neumorphic-hover group"
                >
                  <div className="p-2.5 bg-foreground rounded-lg group-hover:bg-primary transition-colors [&_svg]:text-background">
                    {info.icon}
                  </div>
                  <div>
                    <p className="label-spaced text-[0.65rem]">{info.label}</p>
                    <p className="font-medium text-foreground">{info.value}</p>
                  </div>
                </motion.a>
              ))}

              <motion.div variants={itemVariants} className="mt-6 p-6 rounded-xl neumorphic-inset">
                <h4 className="font-display text-sm font-bold uppercase tracking-wider mb-2 text-primary">Let's Build Something Great</h4>
                <p className="text-sm text-muted-foreground">
                  Whether you have a project idea or just want to connect, I'm always open to discussing new opportunities and collaborations.
                </p>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="space-y-6 p-8 bg-card bg-wireframe rounded-2xl neumorphic">
                <div>
                  <Input
                    type="text"
                    name="from_name"
                    placeholder="Your Name"
                    required
                    className="bg-background border border-border focus-visible:ring-primary"
                  />
                </div>
                
                <div>
                  <Input
                    type="email"
                    name="from_email"
                    placeholder="Your Email"
                    required
                    className="bg-background border border-border focus-visible:ring-primary"
                  />
                </div>
                
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    required
                    rows={6}
                    className="bg-background border border-border resize-none focus-visible:ring-primary"
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full font-bold uppercase tracking-wider"
                  size="lg"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
