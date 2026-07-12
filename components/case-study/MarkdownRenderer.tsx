import React from "react";
import ReactMarkdown from "react-markdown";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-lg max-w-none text-text-primary">
      <ReactMarkdown
        components={{
          h2: ({ ...props }) => (
            <h2 className="text-3xl font-heading font-bold mt-16 mb-6 text-text-primary" {...props} />
          ),
          h3: ({ ...props }) => (
            <h3 className="text-2xl font-heading font-bold mt-12 mb-4 text-text-primary" {...props} />
          ),
          p: ({ ...props }) => (
            <p className="mb-6 leading-relaxed text-text-secondary" {...props} />
          ),
          ul: ({ ...props }) => (
            <ul className="list-disc pl-6 mb-6 space-y-2 text-text-secondary" {...props} />
          ),
          li: ({ ...props }) => <li className="leading-relaxed" {...props} />,
          strong: ({ ...props }) => (
            <strong className="font-bold text-text-primary" {...props} />
          ),
          a: ({ ...props }) => (
            <a className="text-accent hover:underline underline-offset-4" {...props} />
          ),
          blockquote: ({ ...props }) => (
            <blockquote className="border-l-4 border-accent pl-6 italic text-text-primary my-8" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
