import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FolderOpen, Activity, Layers } from "lucide-react";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/case-studies";
import { MarkdownRenderer } from "@/components/case-study/MarkdownRenderer";
import { Button } from "@/components/ui/Button";

// Generate static params for all case studies at build time
export function generateStaticParams() {
  const studies = getAllCaseStudies();
  return studies.map((study) => ({
    slug: study.slug,
  }));
}

// Generate dynamic metadata based on the case study
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudyBySlug(params.slug);
  
  if (!study) {
    return {
      title: "Not Found | Mietimi Cynthia",
    };
  }

  return {
    title: `${study.title} | Mietimi Cynthia`,
    description: `A case study on ${study.title} - ${study.category}`,
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  return (
    <article className="min-h-screen pb-32">
      {/* Header Section */}
      <header className="container mx-auto px-4 md:px-6 pt-24 pb-12 md:pt-32 border-b border-border">
        <div className="max-w-5xl mx-auto">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Work
          </Link>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 text-text-primary">
            {study.title}
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mb-12">
            A comprehensive case study exploring the design process and visual systems for {study.title}.
          </p>
          
          {/* Bento Box Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Category & Role */}
            <div className="bg-background-alt p-6 rounded-2xl border border-border flex flex-col justify-between">
              <div className="flex items-center gap-2 text-accent mb-4">
                <FolderOpen className="w-5 h-5" />
                <h3 className="font-semibold text-xs tracking-wider uppercase">Domain & Role</h3>
              </div>
              <div>
                <p className="text-text-primary font-medium text-lg">{study.category}</p>
                <p className="text-text-secondary text-sm mt-1">{study.role}</p>
              </div>
            </div>

            {/* Status */}
            <div className="bg-background-alt p-6 rounded-2xl border border-border flex flex-col justify-between">
              <div className="flex items-center gap-2 text-accent mb-4">
                <Activity className="w-5 h-5" />
                <h3 className="font-semibold text-xs tracking-wider uppercase">Project Status</h3>
              </div>
              <p className="text-text-primary font-medium text-lg leading-tight">{study.status}</p>
            </div>

            {/* Stack */}
            <div className="bg-background-alt p-6 rounded-2xl border border-border flex flex-col justify-between sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 text-accent mb-4">
                <Layers className="w-5 h-5" />
                <h3 className="font-semibold text-xs tracking-wider uppercase">Stack / Tools</h3>
              </div>
              {study.stack && study.stack.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {study.stack.map(s => (
                    <span key={s} className="bg-white border border-border text-text-primary text-xs font-medium px-2.5 py-1 rounded-md shadow-sm">
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-text-secondary text-sm">Design only, no build stack</p>
              )}
            </div>
          </div>
          
          {study.live_url && (
            <div className="mt-8 flex justify-start">
              <Button href={study.live_url} external variant="primary" className="flex items-center gap-2">
                View Live Site <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content & Visuals */}
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          {/* We interleave visuals if needed, but per the rules, visuals are in an array and the markdown has sections. 
              A common pattern is to render the markdown body, and then the visual gallery, or render visuals at the top. 
              Let's render the first image as a hero if exists, then content, then the rest of the images as a gallery. */}
          
          {study.images && study.images.length > 0 && (
            <div className="mb-20">
              <figure className="relative w-full overflow-hidden rounded-xl border border-border bg-background-alt">
                <Image
                  src={study.images[0].src}
                  alt={study.images[0].alt}
                  width={1200}
                  height={800}
                  className="w-full h-auto object-contain"
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </figure>
              {study.images[0].caption && (
                <p className="text-center text-sm text-text-secondary mt-4">
                  {study.images[0].caption}
                </p>
              )}
            </div>
          )}

          <MarkdownRenderer content={study.content} />

          {study.images && study.images.length > 1 && (
            <div className="mt-24 space-y-16">
              <h2 className="text-3xl font-heading font-bold mb-8 text-text-primary border-b border-border pb-4">
                Visual Gallery
              </h2>
              {study.images.slice(1).map((image, index) => (
                <figure key={index} className="flex flex-col gap-4">
                  <div className="relative w-full overflow-hidden rounded-xl border border-border bg-background-alt">
                    {/* For mixed aspect ratios, standard <img> or relative div with auto height is better, 
                        but next/image with layout fill requires a container with aspect ratio. 
                        We can use a wide standard aspect or let the user define it. 
                        We'll use aspect-auto with width/height but we don't have dims.
                        Let's use a very tall aspect ratio or Next.js responsive image trick. */}
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={1200}
                      height={800}
                      className="w-full h-auto object-contain"
                      sizes="(max-width: 1200px) 100vw, 1200px"
                    />
                  </div>
                  {image.caption && (
                    <figcaption className="text-center text-sm text-text-secondary">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
