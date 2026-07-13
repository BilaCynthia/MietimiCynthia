import React from 'react';

const testimonials = [
  {
    quote: "Cynthia isn't afraid to tell you when something's not working, even if it's your idea. That honesty made the final product way better.",
    author: "Mr Collins, Founder"
  },
  {
    quote: "She's good at taking complicated stuff and making it easy to understand, without dumbing it down. Our engineers loved working off her files, everything just made sense.",
    author: "Eunice Falade, Operations Lead"
  },
  {
    quote: "I've worked with designers who need a lot of hand holding. Cynthia's not like that. Give her a rough idea and she'll figure out the rest, and somehow still get it right.",
    author: "Gabriel, Developer"
  },
  {
    quote: "Most designers take a week to send back one round of edits. Cynthia had ours back in a day, and they were better than what we asked for.",
    author: "Benedict, Developer"
  },
  {
    quote: "Cynthia thinks about the person actually using the app, not just how it looks in a deck. You can tell in every screen she makes.",
    author: "Eric, Product Manager"
  }
];

export function TestimonialsMarquee() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4 text-center">
          What partners say
        </h2>
        <p className="text-text-secondary text-center max-w-2xl mx-auto">
          Direct feedback from the founders, developers, and product teams I&apos;ve worked with.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 pb-8">
        <div className="relative flex overflow-hidden group">
          {/* Track 1 */}
          <div className="flex animate-marquee shrink-0 items-stretch group-hover:[animation-play-state:paused]">
            {testimonials.map((t, i) => (
              <div 
                key={i} 
                className="w-[320px] md:w-[420px] whitespace-normal bg-background-alt border border-border rounded-2xl p-8 mx-4 flex-shrink-0 flex flex-col justify-between shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-text-primary text-base md:text-lg mb-8 leading-relaxed">
                  &quot;{t.quote}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-heading font-bold text-sm">
                    {t.author.charAt(0)}
                  </div>
                  <span className="text-text-secondary text-sm font-medium uppercase tracking-wider">
                    {t.author}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {/* Track 2 (Duplicate for seamless loop) */}
          <div className="flex animate-marquee shrink-0 items-stretch group-hover:[animation-play-state:paused]" aria-hidden="true">
            {testimonials.map((t, i) => (
              <div 
                key={i + testimonials.length} 
                className="w-[320px] md:w-[420px] whitespace-normal bg-background-alt border border-border rounded-2xl p-8 mx-4 flex-shrink-0 flex flex-col justify-between shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-text-primary text-base md:text-lg mb-8 leading-relaxed">
                  &quot;{t.quote}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-heading font-bold text-sm">
                    {t.author.charAt(0)}
                  </div>
                  <span className="text-text-secondary text-sm font-medium uppercase tracking-wider">
                    {t.author}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
