import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface CinematicHeroProps {
  title: string;
  subtitle?: string;
  cta?: string;
  ctaHref?: string;
  backgroundImage?: string;
  parallax?: boolean;
  className?: string;
}

export function CinematicHero({
  title,
  subtitle,
  cta,
  ctaHref,
  backgroundImage,
  parallax = false,
  className,
}: CinematicHeroProps) {
  return (
    <section
      className={cn(
        "relative flex min-h-screen items-center justify-center overflow-hidden",
        className
      )}
    >
      {/* Background */}
      {backgroundImage ? (
        <div className="absolute inset-0 animate-slow-zoom origin-center">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
            aria-hidden="true"
          />
        </div>
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-br from-noir via-charcoal-900 to-charcoal-800 animate-slow-zoom origin-center"
          aria-hidden="true"
        />
      )}

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-noir/60 via-noir/40 to-noir/70"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <div className="mx-auto mb-8 h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

        <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-6 font-body text-base leading-relaxed text-charcoal-200 sm:text-lg md:text-xl">
            {subtitle}
          </p>
        )}

        {cta && ctaHref && (
          <div className="mt-10">
            <Link
              href={ctaHref}
              className={cn(
                "inline-flex items-center justify-center gap-2",
                "rounded-[var(--radius-md)]",
                "bg-gold-500 text-noir",
                "border border-gold-600",
                "px-7 py-3",
                "font-body text-sm font-medium uppercase tracking-widest",
                "shadow-card",
                "transition-all duration-200 ease-out",
                "hover:bg-gold-600 hover:shadow-elevated hover:translate-y-[-1px]",
                "active:bg-gold-600 active:shadow-none active:translate-y-0",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                "btn-shimmer"
              )}
            >
              {cta}
            </Link>
          </div>
        )}

        <div className="mx-auto mt-10 h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      </div>
    </section>
  );
}
