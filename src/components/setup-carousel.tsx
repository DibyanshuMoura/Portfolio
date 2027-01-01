"use client";

import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import type { SetupShot } from "@/lib/gear";

const STEP_BUTTON =
  "inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-input dark:bg-input/30 dark:hover:bg-input/50";

export function SetupCarousel({ shots }: { shots: readonly SetupShot[] }) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shot = shots[index];

  const step = (delta: number) =>
    setIndex((current) => (current + delta + shots.length) % shots.length);

  return (
    <div role="group" aria-label="Desktop screenshots">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Open setup screenshot ${index + 1}`}
        className="group mb-3 block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-muted"
      >
        <img
          src={shot.image.src}
          alt={shot.alt}
          width={shot.image.width}
          height={shot.image.height}
          className="aspect-[16/10] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </button>

      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => step(-1)} className={STEP_BUTTON}>
          <ChevronLeftIcon className="size-5" />
          <span>prev</span>
        </button>
        <span
          aria-live="polite"
          className="text-sm tabular-nums text-muted-foreground"
        >
          {index + 1} / {shots.length}
        </span>
        <button type="button" onClick={() => step(1)} className={STEP_BUTTON}>
          <span>next</span>
          <ChevronRightIcon className="size-5" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Setup screenshot preview"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto max-w-[94vw] bg-transparent p-0 backdrop:bg-black/90"
      >
        <form method="dialog">
          <button className="sr-only">Close preview</button>
        </form>
        <img
          src={shot.image.src}
          alt={shot.alt}
          width={shot.image.width}
          height={shot.image.height}
          className="max-h-[90dvh] w-auto max-w-[94vw] rounded-xl object-contain"
        />
      </dialog>
    </div>
  );
}
