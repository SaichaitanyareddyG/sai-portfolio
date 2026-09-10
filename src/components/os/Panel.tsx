import type { ReactNode } from "react";

/**
 * A framed terminal region. `path` notches into the top rule on the left,
 * `meta` on the right — the way a tiling terminal labels a pane.
 */
export function Panel({
  id,
  path,
  meta,
  headingId,
  children,
  className = "",
}: {
  id?: string;
  path: string;
  meta?: string;
  headingId?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`panel scroll-mt-24 px-4 pt-8 pb-7 sm:px-6 sm:pt-9 sm:pb-8 ${className}`}
    >
      <h2
        id={headingId}
        className="panel-label font-mono text-[11px] uppercase tracking-[0.16em] text-slate"
      >
        <span className="text-phosphor">~/</span>
        {path}
      </h2>
      {meta && (
        <p className="panel-meta hidden font-mono text-[11px] tracking-[0.1em] text-slate sm:block">
          {meta}
        </p>
      )}
      {children}
    </section>
  );
}
