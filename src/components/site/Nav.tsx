"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { useReducedMotion } from "@/lib/useReducedMotion";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#journey", label: "Journey" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Nav({ name }: { name: string }) {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    // Reveal on any upward intent; hide only once past the hero. Never hide
    // while the mobile sheet is open or the close control goes with it.
    if (!reducedMotion && !open) setHidden(y > lastY.current && y > 400);
    lastY.current = y;
  });

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    // Lock the page behind the sheet so scrolling doesn't leak through.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-[var(--hairline)] bg-void/80 backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-[110rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        <Link href="/#top" onClick={() => setOpen(false)} className="text-sm tracking-tight">
          {name}
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="hidden items-center gap-6 text-sm text-ash sm:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-wipe transition-colors hover:text-chalk">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <Link
            href="/resume"
            className="hidden border border-[var(--hairline)] px-3 py-1.5 text-xs transition-colors hover:border-accent hover:text-accent sm:block"
          >
            Résumé
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline)] text-chalk sm:hidden"
          >
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 8h16M4 16h16"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            animate={reducedMotion ? undefined : { height: "auto", opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            className="overflow-hidden border-t border-[var(--hairline)] bg-void/95 backdrop-blur-md sm:hidden"
          >
            <ul className="px-5 py-4">
              {[...LINKS, { href: "/resume", label: "Résumé" }].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between text-lg tracking-tight"
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-ash">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
