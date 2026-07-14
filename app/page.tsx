import { Metadata } from "next";
import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { getAllCaseStudies } from "@/lib/case-studies";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { ServicesAccordion } from "@/components/ui/ServicesAccordion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TestimonialsMarquee } from "@/components/sections/TestimonialsMarquee";

export const metadata: Metadata = {
  title: "Mietimi Cynthia: Product Designer & AI Engineer",
  description: "Product Designer & AI Engineer building digital tools and experiences.",
};

export default function HomePage() {
  const allStudies = getAllCaseStudies();
  const featuredSlugs = ["bookme", "collins-education", "readly"];
  const featuredStudies = allStudies.filter(study => featuredSlugs.includes(study.slug));

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="w-full pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="page-container">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-8">
          <div className="flex-1 max-w-4xl">
            <FadeIn>
              <div className="flex flex-wrap items-center gap-3 mb-6 text-xs md:text-sm font-bold uppercase tracking-widest text-text-secondary">
                <span>Product Designer & AI Builder</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                <span>Design Engineer</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                <span className="text-accent">AI-Native Product Designer</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold tracking-tight mb-6 text-text-primary">
                I design and build <br />
                <span className="text-accent text-opacity-90">digital products.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-10">
                I partner with founders and engineering teams to turn complex problems into clear, functional, and deeply considered interfaces.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-4">
                <Button href="/work" size="lg">
                  View My Work
                </Button>
                <Button href="/contact" variant="ghost" size="lg">
                  Get in touch
                </Button>
              </div>
            </FadeIn>
          </div>
          <div className="flex-1 w-full max-w-sm lg:max-w-md">
            <FadeIn delay={0.3} className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden">
              <Image 
                src="/mietimi-hero.png" 
                alt="Mietimi Cynthia" 
                fill 
                className="object-cover"
                priority
              />
            </FadeIn>
          </div>
        </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="w-full bg-background-alt py-24 border-y border-border">
        <div className="page-container">
          <FadeIn>
            <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary">My work</h2>
              <Button href="/work" variant="ghost" className="hidden md:inline-flex">
                View All Case Studies →
              </Button>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredStudies.map((study, index) => (
              <FadeIn key={study.slug} delay={0.1 * (index + 1)}>
                <CaseStudyCard study={study} />
              </FadeIn>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Button href="/work" variant="secondary" className="w-full">
              View All Case Studies
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-background py-24 md:py-32">
        <div className="page-container">
          <div className="max-w-3xl">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4 tracking-tight">What I Do</h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
                From first concept to shipped product, here&apos;s where I can help.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <ServicesAccordion />
          </FadeIn>
        </div>
      </section>

      {/* How I Work Section */}
      <section className="w-full bg-background-alt py-24 border-y border-border">
        <div className="page-container">
          <FadeIn className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-text-primary">
              How I Work
            </h2>
            <p className="text-xl text-text-secondary leading-relaxed">
              My approach is research-first and consultative. I partner with founders and engineering teams to build products that solve real business problems, not just visual exercises.
            </p>
          </FadeIn>

          <div className="space-y-16 max-w-4xl mx-auto">
            <FadeIn delay={0.1}>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-4 text-text-primary">
                <span className="text-accent font-mono text-sm border border-accent/20 bg-accent/10 rounded-full px-3 py-1">01</span>
                Understand & Align
              </h3>
              <div className="prose prose-lg text-text-secondary ml-0 md:ml-12 border-l border-border pl-6">
                <p>
                  Every project starts with a conversation. Before any pixels are pushed, I need to understand the core business objective and the exact problem we are trying to solve. Who is the user? What is broken in their current workflow? What metric are we trying to move? I rely heavily on user research, competitor analysis, and direct stakeholder interviews to ensure we are building the right thing.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-4 text-text-primary">
                <span className="text-accent font-mono text-sm border border-accent/20 bg-accent/10 rounded-full px-3 py-1">02</span>
                Systematic Design
              </h3>
              <div className="prose prose-lg text-text-secondary ml-0 md:ml-12 border-l border-border pl-6">
                <p>
                  I approach UI as a system, not a collection of screens. I build robust design tokens, component libraries, and interactive prototypes that stress-test flows early. This means making deliberate tradeoffs, prioritizing clarity over cleverness, ensuring accessibility from day one, and mapping out edge cases so AI engineers aren&apos;t left guessing.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-4 text-text-primary">
                <span className="text-accent font-mono text-sm border border-accent/20 bg-accent/10 rounded-full px-3 py-1">03</span>
                Build & Hand-off
              </h3>
              <div className="prose prose-lg text-text-secondary ml-0 md:ml-12 border-l border-border pl-6">
                <p>
                  Design doesn&apos;t end in Figma. Because I also build, my handoffs are extremely clean. I ensure the implementation matches the design system perfectly. When collaborating with other developers, I provide comprehensive documentation, responsive specifications, and direct support through the build phase to ensure nothing is lost in translation.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* About & Stats Section (Bento Grid) */}
      <section className="w-full py-24 md:py-32">
        <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card 1: Main Bio */}
          <FadeIn className="lg:col-span-5 bg-accent text-white rounded-[2rem] p-10 md:p-12 flex flex-col h-full shadow-sm">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">About Me</h2>
            <p className="text-lg md:text-xl text-white/90 mb-12 leading-relaxed flex-grow">
              I&apos;m Mietimi Cynthia, a product designer and AI engineer. I design clean, functional products and build the ones that need to ship.
            </p>
            <div>
              <Button href="/contact" className="bg-white text-accent hover:bg-white/90 rounded-full px-8 py-6 font-medium inline-flex items-center gap-2">
                Let&apos;s talk <span>↗</span>
              </Button>
            </div>
          </FadeIn>

          {/* Right side stats grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Card 2 */}
            <FadeIn delay={0.1} className="bg-white border border-border rounded-[2rem] p-8 shadow-sm flex flex-col justify-center">
              <div className="flex justify-between items-end mb-6">
                <AnimatedCounter to={2} className="text-5xl md:text-6xl font-heading font-bold text-text-primary tracking-tight" />
                <span className="text-text-secondary font-medium mb-2 uppercase tracking-widest text-xs">years</span>
              </div>
              <div className="w-full h-px bg-border/60 mb-6" />
              <p className="text-text-secondary text-sm leading-relaxed">
                Designing and building products across fintech, logistics, and SaaS, from first concept to shipped screens.
              </p>
            </FadeIn>

            {/* Card 3 */}
            <FadeIn delay={0.2} className="bg-white border border-border rounded-[2rem] p-8 shadow-sm flex flex-col justify-center">
              <div className="flex justify-between items-end mb-6">
                <AnimatedCounter to={6} className="text-5xl md:text-6xl font-heading font-bold text-text-primary tracking-tight" />
                <span className="text-text-secondary font-medium mb-2 uppercase tracking-widest text-xs">projects</span>
              </div>
              <div className="w-full h-px bg-border/60 mb-6" />
              <p className="text-text-secondary text-sm leading-relaxed">
                Case studies covering booking platforms, fintech apps, logistics tools, and full websites, from Figma to production.
              </p>
            </FadeIn>

            {/* Card 4 */}
            <FadeIn delay={0.3} className="bg-white border border-border rounded-[2rem] p-8 shadow-sm flex flex-col justify-center">
              <div className="flex justify-between items-end mb-6">
                <AnimatedCounter to={98} suffix="%" className="text-5xl md:text-6xl font-heading font-bold text-text-primary tracking-tight" />
                <span className="text-text-secondary font-medium mb-2 uppercase tracking-widest text-xs">satisfaction</span>
              </div>
              <div className="w-full h-px bg-border/60 mb-6" />
              <p className="text-text-secondary text-sm leading-relaxed">
                Based on client feedback, after completing websites and apps.
              </p>
            </FadeIn>

            {/* Card 5 */}
            <FadeIn delay={0.4} className="bg-white border border-border rounded-[2rem] p-8 shadow-sm flex flex-col justify-center">
              <div className="flex justify-between items-end mb-6">
                <AnimatedCounter to={15} suffix="+" className="text-5xl md:text-6xl font-heading font-bold text-text-primary tracking-tight" />
                <span className="text-text-secondary font-medium mb-2 uppercase tracking-widest text-xs">clients</span>
              </div>
              <div className="w-full h-px bg-border/60 mb-6" />
              <p className="text-text-secondary text-sm leading-relaxed">
                Founders and businesses who trusted me with their product and design needs.
              </p>
            </FadeIn>

          </div>
        </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsMarquee />

      {/* Contact CTA Section */}
      <section className="w-full py-12 md:py-24 mb-12">
        <div className="page-container">
        <FadeIn className="bg-accent text-white rounded-[2.5rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-lg">
          {/* Decorative subtle element */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white tracking-tight">
                Let&apos;s build something <br className="hidden md:block" />
                <span className="text-white/80">great together.</span>
              </h2>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                I&apos;m currently open for new design and AI engineering opportunities. 
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full lg:w-auto shrink-0">
              <CopyEmail 
                email="bilacynthia09@gmail.com"
                className="group flex w-full lg:w-80 items-center justify-between gap-6 bg-white rounded-2xl p-5 transition-transform hover:-translate-y-1 shadow-sm hover:shadow-md text-left text-text-primary"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">Email</p>
                  <p className="text-text-primary font-medium group-hover:text-accent transition-colors">bilacynthia09@gmail.com</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent text-accent group-hover:text-white transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
              </CopyEmail>
              
              <a 
                href="https://wa.me/2348127138518" 
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 bg-white rounded-2xl p-5 transition-transform hover:-translate-y-1 shadow-sm hover:shadow-md w-full lg:w-80 text-left text-text-primary"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">WhatsApp</p>
                  <p className="text-text-primary font-medium group-hover:text-accent transition-colors">+234 812 713 8518</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent text-accent group-hover:text-white transition-colors shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
              </a>
            </div>
          </div>
        </FadeIn>
        </div>
      </section>
    </div>
  );
}
