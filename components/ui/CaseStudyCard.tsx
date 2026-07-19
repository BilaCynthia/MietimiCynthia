import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CaseStudy } from "@/lib/types";
import { Card, CardContent } from "./Card";
import { Button } from "./Button";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const thumbnail = study.images?.[0];

  return (
    <Card className="transition-all duration-300 hover:shadow-md hover:border-accent/20 h-full border-border bg-white overflow-hidden flex flex-col group">
      <div className="relative aspect-video w-full overflow-hidden bg-background-alt p-6 pb-0">
        <Link href={`/work/${study.slug}`} className="block relative w-full h-full rounded-t-lg border border-b-0 border-border/50 shadow-sm overflow-hidden bg-white">
          {thumbnail ? (
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              fill
              className="object-contain object-top transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text-secondary text-sm">
              No image
            </div>
          )}
        </Link>
      </div>
      <CardContent className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3">
          <div className="text-xs font-bold uppercase tracking-wider text-accent">
            {study.category}
          </div>
          {study.platform && (
            <div className="text-[10px] font-medium bg-background-alt border border-border px-2 py-0.5 rounded text-text-secondary">
              {study.platform}
            </div>
          )}
        </div>
        <Link href={`/work/${study.slug}`} className="block">
          <h3 className="font-heading text-2xl font-bold mb-3 text-text-primary group-hover:text-accent transition-colors">
            {study.title}
          </h3>
        </Link>
        
        {study.problem_summary && (
          <div className="mb-3">
            <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wide mb-1">Problem</h4>
            <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
              {study.problem_summary}
            </p>
          </div>
        )}
        
        {study.outcome_summary && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wide mb-1">Outcome</h4>
            <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
              {study.outcome_summary}
            </p>
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-border/50 flex flex-col gap-3">
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <div>
              <span className="font-semibold text-text-primary text-xs uppercase tracking-wide block mb-0.5">Role</span>
              <span className="text-text-secondary">{study.role}</span>
            </div>
            {study.stack && study.stack.length > 0 && (
              <div>
                <span className="font-semibold text-text-primary text-xs uppercase tracking-wide block mb-0.5">Tools</span>
                <span className="text-text-secondary line-clamp-1" title={study.stack.join(", ")}>{study.stack.join(", ")}</span>
              </div>
            )}
          </div>
          
          <Button href={`/work/${study.slug}`} variant="secondary" className="w-full mt-2 flex justify-between items-center group/btn">
            View Case Study
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
