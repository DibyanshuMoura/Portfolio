"use client";

import { useRef } from "react";

export function BoopAvatar({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  const artRef = useRef<HTMLSpanElement>(null);

  function boop() {
    const element = artRef.current;
    if (!element) return;
    element.classList.remove("boop-active");
    // Restart the animation if the avatar is clicked again mid-boop.
    void element.offsetWidth;
    element.classList.add("boop-active");
  }

  return (
    <button
      type="button"
      onClick={boop}
      aria-label="Boop Dibyanshu's mascot"
      className="relative block size-18 shrink-0 cursor-pointer appearance-none border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        ref={artRef}
        onAnimationEnd={() => artRef.current?.classList.remove("boop-active")}
        className="block size-full origin-[50%_78%]"
      >
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          className="size-full object-cover [image-rendering:pixelated]"
        />
      </span>
    </button>
  );
}
