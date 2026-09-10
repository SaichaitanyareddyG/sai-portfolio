"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useActiveSection } from "@/lib/useActiveSection";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { id: "about", label: "about" },
  { id: "journey", label: "journey" },
  { id: "work", label: "work" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function PrimaryNav() {
  const active = useActiveSection(SECTION_IDS as unknown as string[]);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnClickOutside(e: MouseEvent) {
      const details = detailsRef.current;
      if (details?.open && !details.contains(e.target as Node)) {
        details.open = false;
      }
    }
    function closeOnEscape(e: KeyboardEvent) {
      if (e.key === "Escape" && detailsRef.current) {
        detailsRef.current.open = false;
      }
    }
    document.addEventListener("click", closeOnClickOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnClickOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function closeSheet() {
    if (detailsRef.current) detailsRef.current.open = false;
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-12 border-b border-slate/25">
      {/* Blur lives on its own layer, not the header itself — backdrop-filter on
          the header would make it a containing block for the mobile sheet's
          `fixed inset-0` overlay, clipping it to the header's own height. */}
      <div className="absolute inset-0 -z-10 bg-paper/90 backdrop-blur" />
      <div className="mx-auto flex h-full max-w-275 items-center gap-4 px-4 sm:px-6 lg:px-16">
        <Link
          href="/#top"
          className="shrink-0 font-mono text-sm tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-phosphor"
        >
          <span className="text-phosphor glow">sai</span>
          <span className="text-slate">@bangalore</span>
        </Link>

        <ul className="hidden items-center gap-1 font-mono text-xs lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-phosphor ${
                    isActive
                      ? "bg-phosphor/12 text-phosphor"
                      : "text-slate hover:text-instrument"
                  }`}
                >
                  {isActive && <span aria-hidden="true">▸ </span>}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />

          <a
            href="/resume"
            className="border border-slate/35 px-2.5 py-1 font-mono text-xs text-graphite transition-colors hover:border-phosphor hover:text-phosphor focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor motion-reduce:transition-none"
          >
            ./resume
          </a>

          <details ref={detailsRef} className="group relative lg:hidden">
            <summary
              aria-label="Open section menu"
              className="flex h-9 w-9 list-none items-center justify-center border border-slate/35 text-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-phosphor [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 24 24" width={16} height={16} fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                />
              </svg>
            </summary>

            <div className="fixed inset-0 z-40 hidden group-open:block">
              <div className="absolute inset-0 bg-black/55" onClick={closeSheet} />
              <div className="absolute inset-x-0 bottom-0 max-h-[60vh] overflow-y-auto border-t border-slate/30 bg-paper p-5 pb-10">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                  $ ls ~/
                </p>
                <ul className="space-y-1 font-mono text-sm">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`/#${item.id}`}
                        onClick={closeSheet}
                        aria-current={active === item.id ? "true" : undefined}
                        className={`flex min-h-11 items-center px-2 ${
                          active === item.id ? "text-phosphor" : "text-slate"
                        }`}
                      >
                        {item.label}/
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
