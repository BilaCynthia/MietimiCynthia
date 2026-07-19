import { Metadata } from "next";
import { Mail, MessageCircle, FileText } from "lucide-react";
import { CopyEmail } from "@/components/ui/CopyEmail";

export const metadata: Metadata = {
  title: "Contact | Mietimi Cynthia",
  description: "Get in touch for design and AI engineering opportunities.",
};

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactPage() {
  return (
    <div className="page-container py-20 md:py-32 min-h-[60vh] flex flex-col justify-center">
      <div className="max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm font-medium text-accent">Available for new opportunities</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 text-text-primary tracking-tight">
          Have a project or opportunity? <br className="hidden lg:block" />
          <span className="text-accent text-opacity-90">Let&apos;s create something meaningful.</span>
        </h1>
        <p className="text-lg md:text-xl text-text-secondary mb-16 max-w-2xl leading-relaxed">
          I&apos;m currently open for new design and AI engineering opportunities. 
          Reach out directly and I&apos;ll get back to you as soon as I can.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-3xl">
          {/* Email Card */}
          <CopyEmail 
            email="bilacynthia09@gmail.com"
            className="group flex items-center justify-between gap-6 bg-white border border-border rounded-[1.5rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-accent/30 text-left cursor-pointer"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Email</p>
              <p className="text-text-primary text-lg font-medium group-hover:text-accent transition-colors">bilacynthia09@gmail.com</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent text-accent group-hover:text-white transition-colors shrink-0">
              <Mail className="w-5 h-5" />
            </div>
          </CopyEmail>

          {/* WhatsApp Card */}
          <a 
            href="https://wa.me/2348127138518" 
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 bg-white border border-border rounded-[1.5rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-accent/30 text-left"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">WhatsApp</p>
              <p className="text-text-primary text-lg font-medium group-hover:text-accent transition-colors">+234 812 713 8518</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent text-accent group-hover:text-white transition-colors shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
          </a>

          {/* LinkedIn Card */}
          <a 
            href="https://linkedin.com/in/mietimi-cynthia" 
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 bg-white border border-border rounded-[1.5rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-accent/30 text-left"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">LinkedIn</p>
              <p className="text-text-primary text-lg font-medium group-hover:text-accent transition-colors">Mietimi Cynthia</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent text-accent group-hover:text-white transition-colors shrink-0">
              <LinkedinIcon className="w-5 h-5" />
            </div>
          </a>

          {/* Resume Card */}
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 bg-accent text-white border border-accent rounded-[1.5rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-left"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-2">Portfolio Details</p>
              <p className="text-white text-lg font-medium">Download Resume</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
              <FileText className="w-5 h-5" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
