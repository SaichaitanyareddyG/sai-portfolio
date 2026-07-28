"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded border border-slate/30 px-2 py-1 font-mono text-xs text-slate hover:border-instrument hover:text-instrument"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
