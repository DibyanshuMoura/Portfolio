"use client";

import { useEffect, useState } from "react";
import type { NowPlaying } from "@/lib/lastfm";

const ROW = "flex min-w-0 flex-1 items-center gap-1.5 text-sm text-muted-foreground";

export function NowPlaying({ initial }: { initial: NowPlaying }) {
  const [state, setState] = useState(initial);

  useEffect(() => {
    let stopped = false;
    const read = async () => {
      try {
        const response = await fetch("/api/now-playing", { cache: "no-store" });
        if (!response.ok) return;
        const data: NowPlaying = await response.json();
        if (stopped) return;
        setState((previous) => {
          if (!data.latest && previous.latest) return previous;
          return data;
        });
      } catch {}
    };
    const poll = setInterval(read, 30_000);
    void read();
    return () => {
      stopped = true;
      clearInterval(poll);
    };
  }, []);

  const latest = state.latest;

  if (!latest) {
    const empty =
      state.error || !state.user
        ? "Listening is unavailable right now."
        : "Nothing scrobbled yet.";
    return (
      <p className={ROW}>
        <img src="/spotify.svg" alt="" width={16} height={16} className="size-4 shrink-0" />
        <span className="shrink-0 font-medium text-secondary">Last played</span>
        <span className="shrink-0">—</span>
        <span className="min-w-0 truncate">{empty}</span>
      </p>
    );
  }

  const link =
    latest.url ||
    (state.user
      ? `https://www.last.fm/user/${state.user}`
      : "https://www.last.fm");

  return (
    <div className="flex items-center gap-3">
      <p className={ROW}>
        <img
          src="/spotify.svg"
          alt=""
          width={16}
          height={16}
          className={`size-4 shrink-0 ${
            latest.nowPlaying ? "animate-pulse" : ""
          }`}
        />
        <span className="shrink-0 font-medium text-secondary">
          {latest.nowPlaying ? "Now playing" : "Last played"}
        </span>
        <span className="shrink-0">—</span>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 flex-1 items-center gap-0.5 overflow-hidden text-secondary underline-offset-2 hover:underline"
        >
          <span className="shrink-0">{latest.track}</span>
          <span className="shrink-0">·</span>
          <span className="min-w-0 truncate">{latest.artist}</span>
        </a>
      </p>
    </div>
  );
}

export function NowPlayingSkeleton() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <p className={ROW}>
        <img src="/spotify.svg" alt="" width={16} height={16} className="size-4 shrink-0" />
        <span className="shrink-0 font-medium text-secondary">Last played</span>
        <span className="shrink-0">—</span>
        <span className="h-3.5 w-32 animate-pulse rounded-sm bg-muted-foreground/20" />
      </p>
    </div>
  );
}
