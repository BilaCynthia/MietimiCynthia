"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Product Design (UI/UX)",
    description: "I design clean, functional interfaces for web and mobile apps, from early wireframes to polished, ready-to-build screens.",
  },
  {
    title: "Website Design",
    description: "I design marketing sites and landing pages that build trust fast and guide visitors toward a clear next step.",
  },
  {
    title: "Design to MVP",
    description: "I design and build working products end to end, so what you get is a real, functioning app, not just a handoff.",
  },
  {
    title: "Design Systems",
    description: "I build consistent, scalable component systems that keep a product looking and feeling coherent as it grows.",
  },
  {
    title: "Hosting & Deployment",
    description: "I get your product live, handling deployment and hosting setup so what you approve in design is what actually ships.",
  }
];

export function ServicesAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleService = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full flex flex-col mt-12 md:mt-16">
      {services.map((service, index) => {
        const isActive = activeIndex === index;
        return (
          <div key={index} className="w-full border-b border-border last:border-b-0 overflow-hidden">
            <button
              onClick={() => toggleService(index)}
              className={cn(
                "w-full text-left transition-all duration-300 ease-in-out",
                isActive ? "bg-accent text-white rounded-xl my-4 p-6 md:p-10" : "py-8 hover:bg-background-alt px-4 md:px-6"
              )}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className={cn(
                    "font-heading font-medium tracking-tight transition-all duration-300",
                    isActive ? "text-3xl md:text-4xl lg:text-5xl mb-4" : "text-2xl md:text-3xl text-text-primary"
                  )}>
                    {service.title}
                  </h3>
                  
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-white/80 text-lg md:text-xl max-w-2xl mt-2 leading-relaxed">
                          {service.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="flex-shrink-0 ml-4 pt-1">
                  {isActive ? (
                    <span className="text-white text-2xl font-light">✕</span>
                  ) : (
                    <span className="text-text-primary text-2xl font-light">↗</span>
                  )}
                </div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
