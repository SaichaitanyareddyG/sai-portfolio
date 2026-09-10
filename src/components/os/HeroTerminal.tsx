"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "@/lib/useReducedMotion";

const COMMAND = "whoami";
const TYPE_MS = 62;

export function HeroTerminal({
  name,
  tagline,
  location,
  availability,
  children,
}: {
  name: string;
  tagline: string;
  location: string;
  availability: string;
  children?: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  // Server renders the finished state so the content is in the HTML for crawlers
  // and no-JS readers; the typing effect only ever runs as a client enhancement.
  const [typed, setTyped] = useState(COMMAND);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    if (reducedMotion) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    // Rewind on the next frame rather than in the effect body: the server
    // already painted the finished state, and setting state synchronously here
    // would cascade an extra render before the browser ever gets to paint.
    const frame = requestAnimationFrame(() => {
      setTyped("");
      setRevealed(false);
      for (let i = 1; i <= COMMAND.length; i++) {
        timers.push(setTimeout(() => setTyped(COMMAND.slice(0, i)), i * TYPE_MS));
      }
      timers.push(setTimeout(() => setRevealed(true), COMMAND.length * TYPE_MS + 180));
    });

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [reducedMotion]);

  return (
    <header id="top" className="mx-auto w-full max-w-275 px-4 pt-24 pb-2 sm:px-6 lg:px-16">
      <div className="panel overflow-hidden">
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-slate/20 bg-raised/60 px-3 py-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-alert/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-phosphor/70" />
          </span>
          <p className="truncate font-mono text-[11px] text-slate">
            sai@bangalore — ~/portfolio — zsh
          </p>
          <span className="ml-auto hidden font-mono text-[11px] text-slate sm:inline">
            {location}
          </span>
        </div>

        <div className="px-4 py-6 sm:px-6 sm:py-8">
          <p className="font-mono text-sm">
            <span className="text-phosphor glow">sai@bangalore</span>
            <span className="text-slate">:</span>
            <span className="text-instrument">~</span>
            <span className="text-slate">$ </span>
            <span className={`text-graphite ${revealed ? "" : "caret"}`}>{typed}</span>
          </p>

          <div
            className={`transition-opacity duration-300 motion-reduce:transition-none ${
              revealed ? "opacity-100" : "opacity-0"
            }`}
          >
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-graphite sm:text-5xl">
              {name}
            </h1>
            <p className="mt-3 max-w-2xl font-prose text-base leading-relaxed text-slate sm:text-lg">
              {tagline}
            </p>

            <p className="mt-5 inline-flex items-center gap-2 border border-phosphor/30 bg-phosphor/8 px-3 py-1.5 font-mono text-xs text-phosphor">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-phosphor" />
              {availability}
            </p>

            <nav className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              <Link href="#work" className="text-instrument link-wipe">
                cd work
              </Link>
              <Link href="#contact" className="text-instrument link-wipe">
                cd contact
              </Link>
              <Link href="/resume" className="text-instrument link-wipe">
                cat resume
              </Link>
            </nav>
          </div>

          {children}
        </div>
      </div>
    </header>
  );
}
