"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Linkedin, Github, MapPin, Download } from "lucide-react";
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
      label: "Phone / WhatsApp",
      value: "+91 9656121945",
      href: "https://wa.me/919656121945",
    },
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      label: "Location",
      value: "Calicut, Kerala, India",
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
          <div className="mb-14 space-y-4">
            {!embedded && (
              <motion.div variants={itemVariants}>
                <SectionHeading>Let&apos;s Work Together</SectionHeading>
              </motion.div>
            )}
            <motion.p variants={itemVariants} className="text-foreground/90 text-lg max-w-3xl leading-relaxed">
              Have a project, a role or an idea in mind? I&apos;m a Full Stack Software Developer based in Calicut, Kerala, open to full-time roles and freelance projects. Whether you need an ERP, a payments integration, a mobile app or a deployment sorted out, send me a message.
            </motion.p>
          </div>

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

            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="space-y-6 p-8 bg-card bg-wireframe rounded-2xl neumorphic">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="label-spaced text-xs">Your name</label>
                  <Input
                    id="contact-name"
                    type="text"
                    name="from_name"
                    autoComplete="name"
                    required
                    className="bg-background border border-border focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="label-spaced text-xs">Your email</label>
                  <Input
                    id="contact-email"
                    type="email"
                    name="from_email"
                    autoComplete="email"
                    required
                    className="bg-background border border-border focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="label-spaced text-xs">What can I help you with?</label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    className="bg-background border border-border resize-none focus-visible:ring-primary"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 rounded-full font-bold uppercase tracking-wider"
                    size="lg"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="flex-1 rounded-full font-bold uppercase tracking-wider"
                  >
                    <a
                      href="/Ananthu_Vinod_NM_Resume.pdf"
                      download="Ananthu_Vinod_NM_Full_Stack_Software_Developer_Resume.pdf"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <Download size={16} aria-hidden="true" /> Download Resume
                    </a>
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>

          <motion.p variants={itemVariants} className="mt-14 pt-6 border-t border-border text-sm text-muted-foreground">
            © 2026 Ananthu Vinod NM. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
