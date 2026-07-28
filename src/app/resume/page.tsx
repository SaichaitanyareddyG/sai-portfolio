import Link from "next/link";

export default function ResumePage() {
  return (
    <div id="main-content" className="mx-auto max-w-2xl px-6 py-24">
      <Link href="/#contact" className="font-mono text-sm text-slate hover:text-instrument">
        ← Back
      </Link>
      <h1 className="mt-8 text-2xl font-semibold">Résumé</h1>
      <p className="mt-4 text-base text-slate">
        Rendered résumé and PDF download coming soon. In the meantime, email{" "}
        <a href="mailto:sai29chaitu@gmail.com" className="text-instrument hover:underline">
          sai29chaitu@gmail.com
        </a>{" "}
        for a copy.
      </p>
    </div>
  );
}
