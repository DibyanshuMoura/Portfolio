"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { TooltipBubble } from "@/components/tooltip-bubble";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;

  try {
    localStorage.setItem("theme", theme);
  } catch {}

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#100f0f" : "#f9f9f9");
  }
}

function isEditable(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "light");
  const [hovered, setHovered] = useState(false);

  const toggle = useCallback(() => {
    const next: Theme = getThemeSnapshot() === "dark" ? "light" : "dark";
    applyTheme(next);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isEditable(event.target) ||
        event.key.toLowerCase() !== "d"
      ) {
        return;
      }
      event.preventDefault();
      toggle();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={label}
      data-state={hovered ? "delayed-open" : "closed"}
      data-slot="tooltip-trigger"
      className="navbar-theme-toggle group relative inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <SunIcon className="absolute size-4 opacity-0 scale-50 transition-[opacity,transform] duration-200 ease-out dark:opacity-100 dark:scale-100" />
      <MoonIcon className="absolute size-4 opacity-100 scale-100 transition-[opacity,transform] duration-200 ease-out dark:opacity-0 dark:scale-50" />
      {hovered ? (
        <TooltipBubble label="Toggle mode (D)" side="bottom" align="end" />
      ) : null}
    </button>
  );
}
