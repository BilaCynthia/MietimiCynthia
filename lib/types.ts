export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  title: string;
  slug: string;
  category: string;
  role: "Design" | "Design + Build" | string;
  platform?: string;
  problem_summary?: string;
  outcome_summary?: string;
  status: string;
  stack: string[];
  live_url?: string;
  design_system?: string;
  images: CaseStudyImage[];
  content: string; // The parsed markdown body
}
