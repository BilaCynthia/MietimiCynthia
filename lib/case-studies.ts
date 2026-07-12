import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { CaseStudy } from "./types";

const caseStudiesDirectory = path.join(process.cwd(), "content/case-studies");

// The locked order of case studies
const lockedOrder = [
  "bookme",
  "fleetdrive",
  "klient",
  "collins-education",
  "dashpay",
  "readly",
];

export function getAllCaseStudies(): CaseStudy[] {
  // Check if directory exists
  if (!fs.existsSync(caseStudiesDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(caseStudiesDirectory);
  
  const allCaseStudies = fileNames
    .filter((fileName) => fileName.endsWith(".md") || fileName.endsWith(".mdx"))
    .map((fileName) => {
      const fullPath = path.join(caseStudiesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");

      const { data, content } = matter(fileContents);

      return {
        ...(data as Omit<CaseStudy, "content">),
        content,
      };
    });

  // Sort based on the locked order array
  return allCaseStudies.sort((a, b) => {
    const indexA = lockedOrder.indexOf(a.slug);
    const indexB = lockedOrder.indexOf(b.slug);
    
    // If a slug isn't in the locked order, push it to the end
    const finalIndexA = indexA === -1 ? 999 : indexA;
    const finalIndexB = indexB === -1 ? 999 : indexB;
    
    return finalIndexA - finalIndexB;
  });
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  const allCaseStudies = getAllCaseStudies();
  return allCaseStudies.find((study) => study.slug === slug);
}
