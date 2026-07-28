export function SectionShell({
  id,
  label,
  className = "",
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-slate/20 py-16 lg:grid lg:grid-cols-[200px_1fr] lg:gap-16 ${className}`}
    >
      <h2 id={`${id}-heading`} className="font-mono text-sm text-slate">
        {label}
      </h2>
      <div className="mt-3 max-w-[68ch] lg:mt-0">{children}</div>
    </section>
  );
}
