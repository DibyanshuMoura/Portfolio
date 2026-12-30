export function TooltipBubble({
  label,
  side = "top",
}: {
  label: string;
  side?: "top" | "bottom";
}) {
  return (
    <span
      data-state="delayed-open"
      className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 ${
        side === "top" ? "bottom-full mb-4" : "top-full mt-4"
      }`}
    >
      <span className="tooltip-in inline-flex w-fit max-w-xs items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs whitespace-nowrap text-background">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`absolute left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-foreground ${
          side === "top" ? "top-full -translate-y-1/2" : "bottom-full translate-y-1/2"
        }`}
      />
      <span role="tooltip" className="sr-only">
        {label}
      </span>
    </span>
  );
}
