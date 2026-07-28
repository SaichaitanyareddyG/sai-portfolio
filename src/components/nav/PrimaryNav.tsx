"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useActiveSection } from "@/lib/useActiveSection";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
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
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-slate/20">
      {/* Blur lives on its own layer, not the header itself — backdrop-filter on
          the header would make it a containing block for the mobile sheet's
          `fixed inset-0` overlay, clipping it to the header's own height. */}
      <div className="absolute inset-0 -z-10 bg-paper/85 backdrop-blur" />
      <div className="mx-auto flex h-full max-w-275 items-center justify-between px-6 lg:px-16">
        <Link
          href="/#top"
          className="rounded font-mono text-sm font-semibold tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-instrument"
        >
          SCRG
        </Link>

        <ul className="hidden items-center gap-6 font-mono text-xs uppercase tracking-[0.08em] lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded pb-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-instrument ${
                    isActive
                      ? "text-instrument underline underline-offset-4"
                      : "text-slate hover:text-instrument"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <motion.a
            href="/resume"
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-signal px-4 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Résumé →
          </motion.a>

          <details ref={detailsRef} className="group relative lg:hidden">
            <summary
              aria-label="Open section menu"
              className="flex h-11 w-11 list-none items-center justify-center rounded-full border border-slate/30 text-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-instrument [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 24 24" width={18} height={18} fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                />
              </svg>
            </summary>

            <div className="fixed inset-0 z-40 hidden group-open:block">
              <div className="absolute inset-0 bg-graphite/40" onClick={closeSheet} />
              <div className="absolute inset-x-0 bottom-0 max-h-[60vh] overflow-y-auto rounded-t-2xl border-t border-slate/20 bg-paper p-6 pb-10">
                <ul className="space-y-1 font-mono text-sm uppercase tracking-[0.08em]">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`/#${item.id}`}
                        onClick={closeSheet}
                        aria-current={active === item.id ? "true" : undefined}
                        className={`flex min-h-11 items-center rounded px-2 ${
                          active === item.id ? "text-instrument" : "text-slate"
                        }`}
                      >
                        {item.label}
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
