"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.links.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLSpanElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    void copyEmail();
  }

  return (
    <span
      role="button"
      tabIndex={0}
      onClick={() => void copyEmail()}
      onKeyDown={onKeyDown}
      aria-label={copied ? "Copied" : "Copy email"}
      className="group inline-flex cursor-pointer items-center gap-1.5 text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <span className="hidden group-hover:text-primary md:block">
        {site.links.email}
      </span>
      <span className="block group-hover:text-primary md:hidden">Email</span>
      <span className="relative inline-flex size-4 shrink-0 items-center justify-center group-hover:text-primary">
        <CopyIcon
          className={`absolute inset-0 size-4 text-current transition-[opacity,transform] duration-200 ease-out ${
            copied ? "opacity-0 scale-50" : "opacity-100 scale-100"
          }`}
        />
        <CheckIcon
          className={`absolute inset-0 size-4 transition-[opacity,transform] duration-200 ease-out ${
            copied ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        />
      </span>
    </span>
  );
}
