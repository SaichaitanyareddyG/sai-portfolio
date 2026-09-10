"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CaseStudySummary } from "@/content/case-studies";
import { LayerFilterable } from "@/components/layer/LayerFilterable";
import { revealViewport, staggerContainer, staggerItem } from "@/lib/motion";

export function FileList({ caseStudies }: { caseStudies: CaseStudySummary[] }) {
  return (
    <div className="mt-4">
      <p className="font-mono text-xs text-slate">total {caseStudies.length}</p>

      <motion.ul
        data-reveal
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        variants={staggerContainer(70)}
        className="mt-2 divide-y divide-slate/10"
      >
        {caseStudies.map((cs) => (
          <motion.li key={cs.slug} variants={staggerItem}>
            <LayerFilterable tags={cs.stack}>
              <Link href={`/work/${cs.slug}`} className="group block py-3.5">
                <div className="flex flex-wrap items-baseline gap-x-3 font-mono text-xs text-slate">
                  <span className="hidden sm:inline">-rw-r--r--</span>
                  <span className="hidden sm:inline">sai staff</span>
                  <span className="text-instrument group-hover:underline">{cs.slug}.md</span>
                  <span className="ml-auto hidden sm:inline">{cs.dates}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-graphite group-hover:text-instrument">
                  {cs.title}
                </h3>
                <p className="font-mono text-xs text-slate">
                  {cs.org} · {cs.dates}
                </p>
              </Link>
            </LayerFilterable>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
