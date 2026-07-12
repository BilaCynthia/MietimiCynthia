import { Metadata } from "next";
import Image from "next/image";
import { CopyEmail } from "@/components/ui/CopyEmail";

export const metadata: Metadata = {
  title: "About: Mietimi Cynthia",
  description: "Product Designer and AI Engineer based in Lagos.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20 md:py-32">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        <div className="flex-1 max-w-2xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
          Hi, I&apos;m Mietimi Cynthia Bila.
        </h1>
        
        <div className="prose prose-lg text-text-primary mb-12 space-y-6">
          <p>
            I am a Product Designer and AI Engineer. I build digital tools and experiences that solve actual problems for businesses and people. 
          </p>
          <p>
            My work is grounded in research and rapid iteration. I don&apos;t believe in designing for the sake of aesthetics alone. If a product looks beautiful but fails to reduce friction or solve the core user need, it hasn&apos;t done its job. I spend my time talking to users, understanding edge cases, and working closely with engineers to ensure what we design is exactly what ships.
          </p>
          <p>
            I take ownership of the end-to-end process, from the initial messy discovery phase to the final polished implementation in code. When I&apos;m not designing or writing code, I&apos;m usually dissecting the UX of everyday apps or exploring new AI technologies.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 border-t border-border pt-12">
          <div>
            <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">Connect</h2>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://www.linkedin.com/in/mietimi-bila-561872219/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline underline-offset-4"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/bila_cynthiaa" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline underline-offset-4"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          
          <div className="sm:ml-12">
            <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">Direct</h2>
            <ul className="space-y-2">
              <li>
                <CopyEmail 
                  email="bilacynthia09@gmail.com" 
                  className="font-medium text-accent hover:underline underline-offset-4 text-left"
                />
              </li>
              <li>
                <a 
                  href="https://wa.me/2348127138518" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline underline-offset-4"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        </div>
        
        <div className="w-full lg:w-1/3 max-w-md mx-auto lg:mx-0">
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden">
            <Image 
              src="/mietimi-hero.png" 
              alt="Mietimi Cynthia" 
              fill 
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
