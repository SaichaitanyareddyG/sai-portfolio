"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal, MaskText } from "@/components/motion/Reveal";

function IstClock() {
  // Time is client-only: rendering it on the server ships a value that is
  // already wrong by the time it reaches the browser, and mismatches hydration.
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums text-ash">
      {now ? `${now} IST` : " "}
    </span>
  );
}

export function Contact({
  email,
  github,
  linkedin,
  noticePeriod,
}: {
  email: string;
  github: string;
  linkedin: string;
  noticePeriod: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked by permissions; the mailto link still works.
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[110rem] scroll-mt-24 px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32 lg:px-14"
    >
      <h2 className="eyebrow">Contact</h2>

      <p className="display mt-8 text-[clamp(2.2rem,8vw,7rem)]">
        <MaskText lines={["Let's build", "something exact."]} lineClassName="pb-[0.06em]" />
      </p>

      <Reveal className="mt-12" delay={0.1}>
        <div className="flex flex-col gap-10 border-t border-[var(--hairline)] pt-10 md:flex-row md:justify-between">
          <div>
            <p className="max-w-md text-sm leading-relaxed text-ash sm:text-base">
              Open to full-stack and backend roles. Based in Bangalore, notice period{" "}
              {noticePeriod}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${email}`}
                className="text-[clamp(1.1rem,2.6vw,1.9rem)] tracking-tight link-wipe"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.6875rem] text-ash transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? "copied" : "copy"}
              </button>
            </div>
          </div>

          <ul className="flex shrink-0 flex-col gap-3 text-sm md:items-end">
            <li>
              <a href={github} target="_blank" rel="noopener noreferrer" className="link-wipe">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="link-wipe">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <Link href="/resume" className="link-wipe">
                Résumé ↗
              </Link>
            </li>
            <li className="pt-2">
              <IstClock />
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
