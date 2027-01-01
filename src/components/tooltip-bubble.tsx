export function TooltipBubble({
  label,
  side = "top",
  align = "center",
}: {
  label: string;
  side?: "top" | "bottom";
  align?: "center" | "end";
}) {
  const position =
    align === "end" ? "right-0" : "left-1/2 -translate-x-1/2";
  const arrowPosition =
    align === "end" ? "right-3" : "left-1/2 -translate-x-1/2";

  return (
    <span
      data-state="delayed-open"
      className={`tooltip-layer pointer-events-none absolute z-50 ${position} ${
        side === "top" ? "bottom-full mb-4" : "top-full mt-4"
      }`}
    >
      <span className="tooltip-in inline-flex w-fit max-w-xs items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs whitespace-nowrap text-background">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`absolute ${arrowPosition} size-2.5 rotate-45 rounded-[2px] bg-foreground ${
          side === "top" ? "top-full -translate-y-1/2" : "bottom-full translate-y-1/2"
        }`}
      />
      <span role="tooltip" className="sr-only">
        {label}
      </span>
    </span>
  );
}
