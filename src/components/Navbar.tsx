"use client";

import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Works", id: "portfolio" },
    { name: "Services", id: "services" },
    { name: "About me", id: "about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="font-display text-lg font-extrabold uppercase tracking-wider text-foreground"
          >
            Ananthu<span className="text-primary">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              className="rounded-full border-foreground/40 font-bold uppercase tracking-wider text-xs"
            >
              <a href="/Ananthu_Vinod_NM_Resume.pdf" download>
                <Download size={16} className="mr-2" />
                Resume
              </a>
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="rounded-full font-bold uppercase tracking-wider text-xs"
            >
              LET'S TALK
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="block font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button asChild variant="outline" className="w-full rounded-full font-bold uppercase tracking-wider">
              <a href="/Ananthu_Vinod_NM_Resume.pdf" download>
                <Download size={16} className="mr-2" />
                Download Resume
              </a>
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full rounded-full font-bold uppercase tracking-wider"
            >
              LET'S TALK
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
