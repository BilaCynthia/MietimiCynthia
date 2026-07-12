import { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/case-studies";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Work | Mietimi Cynthia",
  description: "Portfolio of selected case studies.",
};

export default function WorkIndexPage() {
  const studies = getAllCaseStudies();

  return (
    <div className="container mx-auto px-4 md:px-6 py-20 md:py-32">
      <FadeIn className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-text-primary">
          All Case Studies
        </h1>
        <FadeIn delay={0.1}>
          <p className="text-xl text-text-secondary max-w-2xl leading-relaxed mb-16">
            A selection of projects covering end-to-end product design, prototyping, and AI engineering.
          </p>
        </FadeIn>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {studies.map((study, index) => (
          <FadeIn key={study.slug} delay={0.1 * (index + 1)}>
            <CaseStudyCard study={study} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
