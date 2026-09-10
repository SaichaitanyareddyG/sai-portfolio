"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { MaskText } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/lib/useReducedMotion";

// WebGL never runs on the server, and it shouldn't block first paint either.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

export function Hero({
  name,
  role,
  location,
  availability,
}: {
  name: string[];
  role: string;
  location: string;
  availability: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden pb-16 pt-32">
      <HeroScene />

      {/* Two scrims: a radial one to sink the sphere's edges into the ground,
          and a linear one so the copy at the bottom always has a dark floor
          under it wherever the particles happen to bunch up. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_42%,transparent_20%,var(--color-void)_92%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,var(--color-void)_28%,transparent_100%)]"
      />

      <div className="relative mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-14">
        {/* Solid chips rather than bare dim text — this sits directly on top of
            the particle field, where low-contrast type disappears. */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/12 px-3 py-1.5 text-xs font-medium text-accent backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              {!reducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {availability}
          </span>

          <span className="inline-flex items-center rounded-full border border-[var(--hairline)] bg-void/70 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/75 backdrop-blur-sm">
            {location}
          </span>
        </div>

        <h1 className="display mt-7 text-[clamp(2.6rem,10.5vw,10rem)]">
          <MaskText lines={name} lineClassName="pb-[0.06em]" />
        </h1>

        <div className="mt-9 flex flex-col gap-8 border-t border-[var(--hairline)] pt-7 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-ash sm:text-lg">{role}</p>

          <nav className="flex shrink-0 gap-7 text-sm">
            <Link href="#work" className="link-wipe">
              Selected work
            </Link>
            <Link href="#contact" className="link-wipe text-ash hover:text-chalk">
              Get in touch
            </Link>
          </nav>
        </div>
      </div>

      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
        >
          <motion.span
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="block h-9 w-px bg-gradient-to-b from-transparent via-ash to-transparent"
          />
        </motion.div>
      )}
    </section>
  );
}
