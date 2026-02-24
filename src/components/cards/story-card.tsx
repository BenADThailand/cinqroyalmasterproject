import { cn } from "@/lib/cn";

export interface StoryCardProps {
  /** Section title displayed above the separator */
  title: string;
  /** Narrative content body */
  content: string;
  /** Additional class names */
  className?: string;
}

export function StoryCard({ title, content, className }: StoryCardProps) {
  return (
    <section className={cn("py-10", className)}>
      <h2 className="font-heading text-[1.875rem] font-bold leading-[1.25] text-noir">
        {title}
      </h2>

      {/* Decorative gold separator */}
      <div
        className="separator-gold my-6 w-24"
        role="separator"
        aria-hidden="true"
      />

      <div className="max-w-prose">
        <p className="font-body text-base leading-relaxed text-charcoal-600 whitespace-pre-line">
          {content}
        </p>
      </div>
    </section>
  );
}
