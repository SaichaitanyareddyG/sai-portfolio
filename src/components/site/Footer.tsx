export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-[var(--hairline)]">
      <div className="mx-auto flex w-full max-w-[110rem] flex-wrap items-center justify-between gap-3 px-5 py-8 text-xs text-ash sm:px-8 lg:px-14">
        <p>
          © {new Date().getFullYear()} {name}
        </p>
        {/* Said "No trackers" until analytics landed. Cookieless still isn't
            none, and a false privacy claim is worse than no claim. */}
        <p>Built with Next.js, Three.js and GSAP. Cookieless analytics, no ads.</p>
      </div>
    </footer>
  );
}
