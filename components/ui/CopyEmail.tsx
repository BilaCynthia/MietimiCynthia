"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface CopyEmailProps {
  email: string;
  className?: string;
  children?: React.ReactNode;
}

export function CopyEmail({ email, className, children }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className={cn("relative cursor-pointer group", className)}
      title="Copy email to clipboard"
    >
      {children || email}
      {copied && (
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-text-primary text-background text-xs px-3 py-1.5 rounded shadow-lg whitespace-nowrap animate-in fade-in zoom-in duration-200">
          Copied!
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-text-primary" />
        </span>
      )}
    </button>
  );
}
