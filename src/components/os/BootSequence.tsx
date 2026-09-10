"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type BootLine = { text: string; status?: "ok" | "warn" };

const SESSION_KEY = "scrg-os-booted";
const LINE_MS = 95;

export function BootSequence({ lines }: { lines: BootLine[] }) {
  const reducedMotion = useReducedMotion();
  // Start hidden so SSR markup and the first client paint agree; the effect
  // below decides whether this session still owes the user a boot.
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(0);
  const [dismissing, setDismissing] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // Snapshotted once: a fresh array identity from the parent must not restart —
  // or worse, re-enter and abandon — an in-flight sequence.
  const [seq] = useState(lines);

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setDismissing(true);
    const t = setTimeout(() => setVisible(false), 260);
    timers.current.push(t);
  }, []);

  useEffect(() => {
    let alreadyBooted = true;
    try {
      alreadyBooted = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // Private mode / storage blocked: treat as booted and skip the sequence
      // rather than replaying it on every navigation.
    }
    if (alreadyBooted || reducedMotion) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* non-fatal */
    }

    // Whether we owe a boot is only knowable on the client, so the overlay has
    // to switch on after hydration. Doing it on the next frame instead of in
    // the effect body keeps it out of the render cascade.
    const frame = requestAnimationFrame(() => {
      setVisible(true);
      seq.forEach((_, i) => {
        timers.current.push(setTimeout(() => setShown(i + 1), i * LINE_MS));
      });
      timers.current.push(setTimeout(finish, seq.length * LINE_MS + 420));
    });

    return () => {
      cancelAnimationFrame(frame);
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [seq, reducedMotion, finish]);

  useEffect(() => {
    if (!visible) return;
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, finish]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      onClick={finish}
      className={`fixed inset-0 z-70 flex cursor-pointer flex-col justify-end bg-paper px-6 pb-16 font-mono text-xs transition-opacity duration-250 lg:px-16 ${
        dismissing ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="mx-auto w-full max-w-275">
        {seq.slice(0, shown).map((line, i) => (
          <p key={i} className="leading-6">
            {line.status && (
              <span
                className={line.status === "ok" ? "text-phosphor" : "text-signal"}
              >{`[ ${line.status === "ok" ? "OK" : "..."} ] `}</span>
            )}
            <span className={line.status ? "text-slate" : "text-graphite"}>{line.text}</span>
          </p>
        ))}
        <p className="mt-3 text-slate">press any key to skip</p>
      </div>
    </div>
  );
}
