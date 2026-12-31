"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPLASH } from "./content";
import { HeartDoodle, RibbonBow, SparkleDoodle } from "./Doodles";
import { TORN_CURTAIN_PATH } from "./torn";

interface SplashProps {
  onOpen: () => void;
}

export function Splash({ onOpen }: SplashProps) {
  const [digit, setDigit] = useState<6 | 7>(6);
  const [ready, setReady] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const rollTimer = window.setTimeout(() => {
      setDigit(7);
    }, 1300);

    // Fallback in case reduced motion or skipped callbacks prevent onAnimationComplete
    const readyFallback = window.setTimeout(() => {
      setReady(true);
    }, 2400);

    return () => {
      window.clearTimeout(rollTimer);
      window.clearTimeout(readyFallback);
    };
  }, []);

  useEffect(() => {
    if (ready) {
      openBtnRef.current?.focus({ preventScroll: true });
    }
  }, [ready]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Pembuka Tahun Baru 2027 untuk sayangku"
      initial={{ y: 0 }}
      exit={{
        y: "calc(-100% - 36px)",
        transition: { duration: 0.92, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#f9c3d4] via-[#fbd2e0] to-[#f4acc5] text-ink px-6 select-none"
    >
      {/* Subtle analog grain + soft strawberry cream glow */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_56%_at_50%_46%,rgba(255,248,251,0.68),transparent_72%)]"
      />

      {/* Soft floating hearts & sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <HeartDoodle
          style={{ ["--float-rot" as string]: "-12deg" }}
          className="animate-soft-float absolute top-[14%] left-[12%] h-7 w-7 text-rose-deep/35 sm:h-9 sm:w-9"
        />
        <SparkleDoodle
          style={{ ["--float-rot" as string]: "8deg", animationDelay: "0.7s" }}
          className="animate-soft-float absolute top-[18%] right-[14%] h-6 w-6 text-white/80 sm:h-8 sm:w-8"
        />
        <SparkleDoodle
          style={{ ["--float-rot" as string]: "-6deg", animationDelay: "1.2s" }}
          className="animate-soft-float absolute bottom-[22%] left-[16%] h-5 w-5 text-white/75 sm:h-7 sm:w-7"
        />
        <HeartDoodle
          style={{ ["--float-rot" as string]: "14deg", animationDelay: "0.4s" }}
          className="animate-soft-float absolute bottom-[18%] right-[12%] h-6 w-6 text-rose-deep/30 sm:h-8 sm:w-8"
        />
      </div>

      {/* Digicam corner frame marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-10 flex flex-col justify-between"
      >
        <div className="flex justify-between">
          <span className="h-5 w-5 border-l-2 border-t-2 border-ink/25 rounded-tl-sm" />
          <span className="flex items-center gap-2 font-stamp text-sm tracking-[0.2em] text-ink/65">
            <span
              className={`inline-block h-2 w-2 rounded-full transition-colors duration-500 ${
                ready
                  ? "bg-stamp shadow-[0_0_8px_#e6457b]"
                  : "bg-ink/30"
              }`}
            />
            {digit === 7 ? "01 01 '27" : "31 12 '26"}
          </span>
          <span className="h-5 w-5 border-r-2 border-t-2 border-ink/25 rounded-tr-sm" />
        </div>
        <div className="flex justify-between items-end">
          <span className="h-5 w-5 border-l-2 border-b-2 border-ink/25 rounded-bl-sm" />
          <span className="font-stamp text-xs tracking-[0.22em] text-ink/50 uppercase">
            {ready ? "ready · tap buka ♡" : "roll 2026 → 2027"}
          </span>
          <span className="h-5 w-5 border-r-2 border-b-2 border-ink/25 rounded-br-sm" />
        </div>
      </div>

      {/* Center composition */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3"
        >
          <RibbonBow className="h-9 w-15 sm:h-11 sm:w-18 drop-shadow-[0_3px_6px_rgba(160,55,95,0.2)]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-4 py-1.5 font-stamp text-sm sm:text-base tracking-[0.16em] text-ink/85 backdrop-blur-xs shadow-[0_2px_10px_rgba(201,59,111,0.12)]"
        >
          <HeartDoodle className="h-3.5 w-3.5 text-rose-deep" />
          <span>{SPLASH.sublabel}</span>
          <HeartDoodle className="h-3.5 w-3.5 text-rose-deep" />
        </motion.p>

        {/* Big year display with slot-machine vertical roll on the last digit */}
        <h1
          aria-label={`202${digit}`}
          className="font-display font-semibold tracking-[-0.025em] lining-nums tabular-nums leading-[1.15] text-[clamp(4.75rem,21vw,15rem)] text-ink inline-flex items-center justify-center drop-shadow-[0_4px_0_rgba(255,255,255,0.45)]"
        >
          <span aria-hidden="true">202</span>
          <span
            aria-hidden="true"
            className="relative inline-grid place-items-center overflow-hidden px-[0.14em] -mx-[0.14em] py-[0.1em] -my-[0.1em]"
          >
            {/* Invisible spacer keeps exact font width, height, and baseline */}
            <span className="invisible col-start-1 row-start-1">0</span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={digit}
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{
                  y: "-120%",
                  opacity: 0,
                  transition: { duration: 0.36, ease: [0.55, 0.06, 0.68, 0.19] },
                }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 18,
                  mass: 0.9,
                }}
                onAnimationComplete={() => {
                  if (digit === 7) setReady(true);
                }}
                className="col-start-1 row-start-1 inline-block text-rose-deep"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <p className="mt-2 font-stamp text-sm tracking-[0.26em] text-ink/55">
          {SPLASH.eyebrow}
        </p>

        {/* Reserved height so the CTA appearing doesn't shift the year vertically */}
        <div className="mt-8 sm:mt-10 flex h-16 items-center justify-center">
          <AnimatePresence>
            {ready && (
              <motion.button
                ref={openBtnRef}
                type="button"
                onClick={onOpen}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-rose-deep px-9 py-3 text-sm sm:text-base font-medium tracking-[0.04em] text-white shadow-[0_12px_28px_rgba(201,59,111,0.34)] transition-colors hover:bg-[#b53062] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
              >
                <HeartDoodle className="h-4 w-4 text-[#ffd6e6] transition-transform duration-300 group-hover:scale-115" />
                <span>{SPLASH.openLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Torn pink cardstock edge along the bottom of the lifting curtain */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[26px] left-0 h-[28px] w-full text-[#f4acc5] fill-current"
      >
        <path d={TORN_CURTAIN_PATH} />
      </svg>
    </motion.div>
  );
}
