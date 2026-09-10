"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

/**
 * The statement resolves word by word as it scrolls through the viewport —
 * it makes the reader actually read it instead of skimming past.
 */
export function Statement({ id, text }: { id?: string; text: string }) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  const words = text.split(" ");

  return (
    <section id={id} className="mx-auto w-full max-w-[110rem] scroll-mt-24 px-5 py-28 sm:px-8 sm:py-40 lg:px-14">
      <p
        ref={ref}
        className="display max-w-[24ch] text-[clamp(1.7rem,5.2vw,4.4rem)] leading-[1.08]"
      >
        {reducedMotion
          ? text
          : words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              );
            })}
      </p>
    </section>
  );
}
