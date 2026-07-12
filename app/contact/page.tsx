import { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact | Mietimi Cynthia",
  description: "Get in touch for design and AI engineering opportunities.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 min-h-[60vh] flex flex-col justify-center">
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Let&apos;s talk about your next project.
        </h1>
        <p className="text-xl text-text-secondary mb-12">
          I&apos;m currently open for new design and AI engineering opportunities. 
          Reach out directly via email or WhatsApp and I&apos;ll get back to you as soon as I can.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            copyToClipboard="bilacynthia09@gmail.com" 
            size="lg"
            className="w-full sm:w-auto"
          >
            Email Me
          </Button>
          <Button 
            href="https://wa.me/2348127138518" 
            variant="secondary"
            size="lg"
            external
            className="w-full sm:w-auto"
          >
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}
