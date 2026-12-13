import { Link } from "react-router-dom";
import { FiArrowLeft, FiCompass } from "react-icons/fi";

export default function NotFoundPage({ themeColor }) {
  return (
    <section
      className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12"
      style={{ "--error-color": themeColor }}
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-[4.5px] border border-zinc-800 bg-zinc-900/95 px-6 py-12 text-center shadow-2xl shadow-black/30 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[var(--error-color)] opacity-80" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-zinc-800 opacity-40" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-zinc-800 opacity-30" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.28em] text-zinc-500">
            <FiCompass
              aria-hidden="true"
              className="text-[var(--error-color)]"
            />
            <span>Lost your way?</span>
          </div>

          <p
            aria-hidden="true"
            className="select-none font-mono text-[clamp(6rem,22vw,13rem)] font-bold leading-[0.72] tracking-[-0.08em] text-zinc-800"
          >
            404
          </p>
          <h1 className="mt-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            This page slipped off the map.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-zinc-400 sm:text-base">
            The address you followed does not point to a place in this
            portfolio. Let&apos;s get you back to familiar ground.
          </p>

          <Link
            to="/"
            className="mt-9 inline-flex items-center gap-2 rounded-[10.8px] border-2 border-[var(--error-color)] bg-[#09090B] px-5 py-3 text-sm font-medium text-white shadow-[2.7px_2.7px_0_var(--error-color)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--error-color)]"
          >
            <FiArrowLeft aria-hidden="true" />
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
