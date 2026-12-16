"use client";

import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-border bg-card/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-foreground font-semibold mb-1">
              Ananthu<span className="text-primary">.</span>
            </p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ananthu Vinod NM. All rights reserved.
            </p>
            {/* <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-1 mt-1">
              Built with <Heart className="w-4 h-4 text-primary fill-primary" /> using React & Tailwind CSS
            </p> */}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex gap-3">
              <a
                href="https://github.com/ananthu-web"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/in/ananthu-vinod-a35063335"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
              <a
                href="mailto:ananthuvinodjr11@gmail.com"
                className="p-3 bg-card rounded-full neumorphic hover:neumorphic-hover transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
            </div>
            
            <button
              onClick={scrollToTop}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium neumorphic hover:neumorphic-hover transition-all"
              aria-label="Back to top"
            >
              ↑ Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
