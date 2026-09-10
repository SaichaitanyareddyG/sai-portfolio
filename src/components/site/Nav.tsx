"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { useReducedMotion } from "@/lib/useReducedMotion";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#journey", label: "Journey" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Nav({ name }: { name: string }) {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    // Reveal on any upward intent; hide only once past the hero.
    if (!reducedMotion) setHidden(y > lastY.current && y > 400);
    lastY.current = y;
  });

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-[var(--hairline)] bg-void/80 backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-[110rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
        <Link href="/#top" className="text-sm tracking-tight">
          {name}
        </Link>

        <div className="flex items-center gap-6">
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
            className="border border-[var(--hairline)] px-3 py-1.5 text-xs transition-colors hover:border-accent hover:text-accent"
          >
            Résumé
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
