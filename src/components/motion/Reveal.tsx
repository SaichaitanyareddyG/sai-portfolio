"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Line-by-line mask reveal. Each line rides up out of its own clipped track,
 * which is what separates this from a plain fade.
 */
export function MaskText({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <span className={className}>
      {lines.map((line, i) =>
        reducedMotion ? (
          <span key={i} className={`line-mask ${lineClassName}`}>
            {line}
          </span>
        ) : (
          <span key={i} className={`line-mask ${lineClassName}`}>
            <motion.span
              data-reveal
              className="block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: delay + i * 0.075, ease: EASE }}
            >
              {line}
            </motion.span>
          </span>
        ),
      )}
    </span>
  );
}
