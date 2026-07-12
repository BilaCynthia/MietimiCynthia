"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  href?: string;
  external?: boolean;
  copyToClipboard?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", href, external, copyToClipboard, children, onClick, ...props }, ref) => {
    const [copied, setCopied] = useState(false);
    
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 relative";
    
    const variants = {
      primary: "bg-accent text-white hover:bg-accent/90",
      secondary: "border border-border bg-background hover:bg-background-alt text-text-primary",
      ghost: "hover:bg-background-alt text-text-primary",
    };
    
    const sizes = {
      default: "h-11 px-6 py-2",
      sm: "h-9 rounded-md px-3 text-sm",
      lg: "h-14 rounded-md px-8 text-lg",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    const handleCopyClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      if (copyToClipboard) {
        navigator.clipboard.writeText(copyToClipboard);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
      if (onClick) onClick(e);
    };

    const copiedTooltip = copied && (
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-text-primary text-background text-xs px-3 py-1.5 rounded shadow-lg whitespace-nowrap animate-in fade-in zoom-in duration-200 z-50">
        Copied!
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-text-primary" />
      </span>
    );

    if (copyToClipboard) {
      return (
        <button 
          className={classes} 
          ref={ref as React.Ref<HTMLButtonElement>} 
          onClick={handleCopyClick}
          {...props}
        >
          {children}
          {copiedTooltip}
        </button>
      );
    }

    if (href) {
      const isExternal = external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
      if (isExternal) {
        return (
          <a
            href={href}
            className={classes}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            ref={ref as React.Ref<HTMLAnchorElement>}
            {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            {children}
          </a>
        );
      }
      return (
        <Link 
          href={href} 
          className={classes} 
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </Link>
      );
    }

    return (
      <button 
        className={classes} 
        ref={ref as React.Ref<HTMLButtonElement>} 
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
