"use client";

import { useEffect, useRef, useCallback } from "react";

/* ─── YouTube IFrame API types ─── */

declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady: (() => void) | undefined;
  }
}

declare namespace YT {
  class Player {
    constructor(elementId: string | HTMLElement, options: PlayerOptions);
    destroy(): void;
    getCurrentTime(): number;
  }
  interface PlayerOptions {
    videoId: string;
    width?: string | number;
    height?: string | number;
    playerVars?: Record<string, string | number>;
    events?: {
      onReady?: (e: PlayerEvent) => void;
      onStateChange?: (e: OnStateChangeEvent) => void;
    };
  }
  interface PlayerEvent {
    target: Player;
  }
  interface OnStateChangeEvent {
    target: Player;
    data: number;
  }
  const PlayerState: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
    BUFFERING: number;
    CUED: number;
    UNSTARTED: number;
  };
}

/* ─── Script loader (singleton) ─── */

let apiLoading = false;
let apiReady = false;
const readyCallbacks: (() => void)[] = [];

function loadYouTubeApi(onReady: () => void) {
  if (apiReady) {
    onReady();
    return;
  }
  readyCallbacks.push(onReady);
  if (apiLoading) return;
  apiLoading = true;

  window.onYouTubeIframeAPIReady = () => {
    apiReady = true;
    readyCallbacks.forEach((cb) => cb());
    readyCallbacks.length = 0;
  };

  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(script);
}

/* ─── Props ─── */

interface YouTubeTrackedPlayerProps {
  videoId: string;
  unitId: string;
  title?: string;
  className?: string;
}

/* ─── Component ─── */

export function YouTubeTrackedPlayer({
  videoId,
  unitId,
  title,
  className,
}: YouTubeTrackedPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YT.Player | null>(null);

  const trackEvent = useCallback(
    (action: string, videoTime: number) => {
      fetch("/api/video/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ unitId, videoId, action, videoTime }),
      }).catch(() => {
        // tracking is best-effort
      });
    },
    [unitId, videoId]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Create a child div for YT to replace
    const playerId = `yt-player-${videoId}`;
    const playerDiv = document.createElement("div");
    playerDiv.id = playerId;
    el.appendChild(playerDiv);

    loadYouTubeApi(() => {
      playerRef.current = new window.YT.Player(playerId, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onStateChange: (event: YT.OnStateChangeEvent) => {
            const time = event.target.getCurrentTime();
            switch (event.data) {
              case window.YT.PlayerState.PLAYING:
                trackEvent("PLAY", time);
                break;
              case window.YT.PlayerState.PAUSED:
                trackEvent("PAUSE", time);
                break;
              case window.YT.PlayerState.ENDED:
                trackEvent("ENDED", time);
                break;
            }
          },
        },
      });
    });

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId, trackEvent]);

  return (
    <div
      ref={containerRef}
      className={`yt-tracked-container ${className ?? ""}`}
      title={title}
    />
  );
}
