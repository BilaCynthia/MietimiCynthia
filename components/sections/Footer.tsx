import React from "react";
import Link from "next/link";
import { CopyEmail } from "@/components/ui/CopyEmail";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-background py-12 mt-20">
      <div className="page-container flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="flex flex-col gap-2">
          <span className="font-heading font-bold text-lg">Mietimi Cynthia</span>
          <span className="text-sm text-text-secondary">
            Product Designer & AI Engineer
          </span>
          <span className="text-xs text-text-secondary mt-2">
            © {new Date().getFullYear()} Mietimi Cynthia. All rights reserved.
          </span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary mb-1">Navigation</span>
            <Link href="/" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Home</Link>
            <Link href="/work" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Work</Link>
            <Link href="/contact" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Contact</Link>
          </div>
          
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary mb-1">Connect</span>
            <a href="https://linkedin.com/in/mietimi-cynthia" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">LinkedIn</a>
            <CopyEmail email="bilacynthia09@gmail.com" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors" />
            <a href="https://wa.me/2348127138518" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">WhatsApp</a>
          </div>
          
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary mb-1">Resources</span>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Download Resume</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
