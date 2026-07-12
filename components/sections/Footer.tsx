import React from "react";
import { CopyEmail } from "@/components/ui/CopyEmail";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-background py-8 md:py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-heading font-bold text-lg">Mietimi Cynthia</span>
          <span className="text-sm text-text-secondary">
            Product Designer & Design Engineer
          </span>
        </div>
        
        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/in/mietimi-bila-561872219/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/bila_cynthiaa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Instagram
          </a>
          <CopyEmail
            email="bilacynthia09@gmail.com"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          />
        </div>
      </div>
    </footer>
  );
};
