export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`container mx-auto max-w-[45rem] px-4 ${className}`}>
      {children}
    </div>
  );
}
