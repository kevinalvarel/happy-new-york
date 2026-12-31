"use client";

import { motion, useReducedMotion } from "motion/react";
import { FOOTER } from "./content";
import { HeartDoodle } from "./Doodles";

export function Footer() {
  const prefersReduced = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative px-5 pt-24 pb-20 sm:px-8 sm:pt-28 sm:pb-24 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-10 flex items-center justify-center gap-3 sm:gap-4 text-rose-deep/30"
        >
          <span className="h-px w-8 sm:w-16 bg-current" />
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 sm:gap-2 font-stamp text-sm tracking-[0.16em] sm:tracking-[0.22em] text-ink-muted">
            <HeartDoodle className="h-3.5 w-3.5 shrink-0 text-rose-deep/75" />
            {FOOTER.eyebrow}
            <HeartDoodle className="h-3.5 w-3.5 shrink-0 text-rose-deep/75" />
          </span>
          <span className="h-px w-8 sm:w-16 bg-current" />
        </div>

        <p className="font-display italic text-[clamp(1.45rem,3.4vw,2.15rem)] leading-[1.42] text-ink">
          “{FOOTER.message}”
        </p>

        <p className="mt-6 inline-flex items-center gap-2 font-hand text-2xl sm:text-[1.9rem] text-rose-deep">
          <span>{FOOTER.from}</span>
          <HeartDoodle className="h-5 w-5" />
        </p>

        <div className="mt-12 flex flex-col items-center gap-5">
          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-deep/25 bg-white/80 px-6 py-2.5 text-sm font-medium text-ink shadow-[0_4px_14px_rgba(201,59,111,0.1)] transition-colors hover:border-rose-deep hover:bg-rose-deep hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-deep cursor-pointer"
          >
            <span>{FOOTER.backToTopLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </button>

          <p className="font-stamp text-xs tracking-[0.24em] text-ink-muted/85 uppercase">
            {FOOTER.stamp}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
