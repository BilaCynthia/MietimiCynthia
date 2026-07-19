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
                <span>Hi, I&apos;m Mietimi Cynthia</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                <span className="text-accent">Product Designer & AI Engineer</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold tracking-tight mb-6 text-text-primary">
                I design digital <br />
                <span className="text-accent text-opacity-90">products with purpose.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-10">
                I partner with founders and engineering teams to turn complex problems into clear, functional, and deeply considered interfaces that drive real business impact.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-4">
                <Button href="/work" size="lg">
                  View My Work
                </Button>
                <Button href="/resume.pdf" variant="secondary" size="lg" external>
                  Download Resume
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

      {/* Design Process Section */}
      <section className="w-full bg-background-alt py-24 border-y border-border">
        <div className="page-container">
          <FadeIn className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-text-primary">
              Design Process
            </h2>
            <p className="text-xl text-text-secondary leading-relaxed">
              My approach is systematic and research-driven, ensuring we build products that solve real business problems.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: '01', title: 'Research', desc: 'Understanding the core business objective and user needs through interviews and competitive analysis.' },
              { num: '02', title: 'Define', desc: 'Synthesizing findings into clear problem statements, user personas, and actionable requirements.' },
              { num: '03', title: 'Design', desc: 'Building robust design systems, wireframes, and high-fidelity interfaces prioritizing clarity.' },
              { num: '04', title: 'Test', desc: 'Validating decisions through interactive prototypes and user feedback loops to ensure usability.' },
              { num: '05', title: 'Deliver', desc: 'Providing clean handoffs with comprehensive documentation and code-ready components.' },
            ].map((step, idx) => (
              <FadeIn key={step.title} delay={0.1 * idx} className="bg-white p-6 rounded-2xl border border-border shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                <span className="text-accent font-mono text-xs font-bold bg-accent/10 px-2 py-1 rounded w-fit mb-4">{step.num}</span>
                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{step.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="w-full bg-background py-24 md:py-32">
        <div className="page-container">
          <FadeIn className="mb-16 max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-text-primary">Professional Experience</h2>
          </FadeIn>
          
          <div className="max-w-4xl space-y-12">
            {[
              {
                role: 'Product Designer & AI Engineer',
                company: 'Independent / Freelance',
                duration: '2023 - Present',
                responsibilities: 'Partnering with founders to design and build end-to-end digital products, SaaS platforms, and AI-driven tools.',
                achievements: ['Designed and built BookMe, a full-stack booking platform', 'Delivered UI/UX systems for fintech and logistics applications']
              },
              {
                role: 'UI/UX Designer',
                company: 'Various Agencies',
                duration: '2021 - 2023',
                responsibilities: 'Designed web and mobile applications for clients in e-commerce, logistics, and education sectors. Collaborated with engineering teams for seamless handoffs.',
                achievements: ['Delivered 12+ successful client projects', 'Implemented accessibility standards and comprehensive design systems']
              }
            ].map((exp, idx) => (
              <FadeIn key={idx} delay={0.1 * idx} className="border-l-2 border-border pl-6 md:pl-8 relative hover:border-accent transition-colors group">
                <div className="absolute w-4 h-4 bg-background border-2 border-border group-hover:border-accent transition-colors rounded-full -left-[9px] top-1" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-text-primary">{exp.role}</h3>
                  <span className="text-text-secondary font-mono text-sm">{exp.duration}</span>
                </div>
                <div className="text-accent font-medium mb-4">{exp.company}</div>
                <p className="text-text-secondary mb-4 leading-relaxed">{exp.responsibilities}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((ach, i) => (
                    <li key={i} className="text-text-secondary text-sm flex items-start gap-2">
                      <span className="text-accent mt-0.5 opacity-60">✦</span>
                      {ach}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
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
                <AnimatedCounter to={4} suffix="+" className="text-5xl md:text-6xl font-heading font-bold text-text-primary tracking-tight" />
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
                <AnimatedCounter to={18} suffix="+" className="text-5xl md:text-6xl font-heading font-bold text-text-primary tracking-tight" />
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
