import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CaseStudy } from "@/lib/types";
import { Card, CardContent } from "./Card";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const thumbnail = study.images?.[0];

  return (
    <Link href={`/work/${study.slug}`} className="group block">
      <Card className="transition-all duration-300 hover:shadow-md hover:border-accent/20 h-full border-border bg-white overflow-hidden flex flex-col">
        <div className="relative aspect-video w-full overflow-hidden bg-background-alt p-6 pb-0">
          <div className="relative w-full h-full rounded-t-lg border border-b-0 border-border/50 shadow-sm overflow-hidden bg-white">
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
          </div>
        </div>
        <CardContent className="p-6 flex flex-col flex-1">
          <div className="text-xs font-bold uppercase tracking-wider text-accent mb-2">
            {study.category}
          </div>
          <h3 className="font-heading text-2xl font-bold mb-2 text-text-primary group-hover:text-accent transition-colors">
            {study.title}
          </h3>
          <p className="text-text-secondary text-sm mt-auto pt-4 border-t border-border/50">
            Role: {study.role}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
