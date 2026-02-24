"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

interface VideoPlayerProps {
  /** URL for the poster/thumbnail image */
  posterUrl?: string;
  /** YouTube video ID for embedding */
  videoId?: string | null;
  /** Video title displayed over the player */
  title?: string;
  /** Additional class names */
  className?: string;
}

export function VideoPlayer({ posterUrl, videoId, title, className }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[var(--radius-md)]",
        "border border-charcoal-200 shadow-card",
        "aspect-video",
        className
      )}
    >
      {!isPlaying ? (
        /* ── Poster / Idle State ── */
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="group relative flex h-full w-full items-center justify-center bg-noir cursor-pointer"
          aria-label={title ? `Play ${title}` : "Play video"}
        >
          {/* Poster image */}
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={title ?? "Video poster"}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              priority={false}
            />
          ) : (
            /* Placeholder gradient when no poster is provided */
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-noir" />
          )}

          {/* Scrim overlay */}
          <div className="absolute inset-0 bg-noir/30 transition-colors duration-300 group-hover:bg-noir/20" />

          {/* Play button */}
          <div
            className={cn(
              "relative z-10 flex items-center justify-center",
              "h-16 w-16 rounded-full",
              "bg-ivory/90 text-noir",
              "shadow-elevated backdrop-blur-sm",
              "transition-all duration-300 ease-out",
              "group-hover:scale-110 group-hover:bg-ivory",
              "group-active:scale-95"
            )}
          >
            <Play className="ml-1 h-6 w-6 fill-current" />
          </div>

          {/* Title overlay */}
          {title && (
            <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-4 pt-10 bg-gradient-to-t from-noir/80 to-transparent">
              <p className="font-heading text-lg font-semibold text-ivory tracking-wide">
                {title}
              </p>
            </div>
          )}
        </button>
      ) : (
        /* ── Active / Playing State ── */
        videoId ? (
          <div className="relative h-full w-full bg-noir">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
              title={title ?? "Video"}
            />
            {/* Return to poster */}
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className={cn(
                "absolute top-3 right-3 z-10",
                "rounded-[var(--radius-sm)] px-3 py-1.5",
                "font-body text-xs text-charcoal-300 uppercase tracking-wider",
                "border border-charcoal-700 bg-charcoal-900/80",
                "transition-colors duration-200",
                "hover:border-charcoal-500 hover:text-ivory",
                "cursor-pointer"
              )}
            >
              Close
            </button>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-noir">
            {/* Decorative border frame */}
            <div className="absolute inset-4 rounded-[var(--radius-sm)] border border-charcoal-700/50" />

            {/* Coming soon text */}
            <div className="relative z-10 text-center">
              <p className="font-heading text-xl font-semibold text-ivory tracking-wide">
                Video Player
              </p>
              <div className="mx-auto my-3 h-px w-12 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
              <p className="font-body text-sm text-charcoal-400 tracking-widest uppercase">
                Coming Soon
              </p>
            </div>

            {/* Return to poster */}
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className={cn(
                "absolute bottom-4 right-4 z-10",
                "rounded-[var(--radius-sm)] px-3 py-1.5",
                "font-body text-xs text-charcoal-300 uppercase tracking-wider",
                "border border-charcoal-700 bg-charcoal-900/80",
                "transition-colors duration-200",
                "hover:border-charcoal-500 hover:text-ivory",
                "cursor-pointer"
              )}
            >
              Close
            </button>
          </div>
        )
      )}
    </div>
  );
}
