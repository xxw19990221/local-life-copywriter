"use client";

import { CopyButton } from "./CopyButton";

interface CopyCardProps {
  label: string;
  content: string;
  badge?: string;
  variant?: "default" | "paragraph";
}

export function CopyCard({
  label,
  content,
  badge,
  variant = "default",
}: CopyCardProps) {
  return (
    <div className="group rounded-lg border border-brand-100 bg-white p-4 shadow-card transition-shadow hover:shadow-elevated">
      <div className="mb-2.5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {badge && (
            <span className="shrink-0 rounded bg-brand-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-600">
              {badge}
            </span>
          )}
          <span className="text-xs font-medium text-brand-400">{label}</span>
        </div>
        <CopyButton text={content} />
      </div>
      <p
        className={
          variant === "paragraph"
            ? "text-sm leading-relaxed text-brand-800 whitespace-pre-wrap"
            : "text-[15px] font-medium leading-snug text-brand-900"
        }
      >
        {content}
      </p>
    </div>
  );
}

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function ResultSection({ title, description, children }: SectionProps) {
  return (
    <section className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-brand-800">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-brand-400">{description}</p>
        )}
      </div>
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}
