"use client";

import { useRef } from "react";
import { motion, stagger, useInView, type Variants } from "motion/react";
import { LETTER } from "./content";
import { HeartDoodle, RibbonBow, SparkleDoodle } from "./Doodles";
import { StaggerText } from "./StaggerText";

interface LetterProps {
  ready: boolean;
}

const paragraphListVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: stagger(0.16, { startDelay: 0.25 }),
    },
  },
};

const paragraphVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Letter({ ready }: LetterProps) {
  const letterRef = useRef<HTMLDivElement>(null);
  const letterInView = useInView(letterRef, { once: true, amount: 0.2 });

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative px-5 pt-24 pb-20 sm:px-8 sm:pt-32 sm:pb-28 md:pt-36 overflow-x-clip"
    >
      {/* Subtle blush glow behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_62%_50%_at_50%_18%,rgba(249,194,213,0.48),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Hero Header */}
        <header className="relative text-center mb-16 sm:mb-24">
          {/* Tiny floating sparkles beside the title */}
          <SparkleDoodle
            aria-hidden="true"
            style={{ ["--float-rot" as string]: "-8deg" }}
            className="animate-soft-float pointer-events-none hidden sm:block absolute left-[6%] top-12 h-7 w-7 text-rose-deep/40"
          />
          <HeartDoodle
            aria-hidden="true"
            style={{ ["--float-rot" as string]: "10deg", animationDelay: "0.8s" }}
            className="animate-soft-float pointer-events-none hidden sm:block absolute right-[7%] top-14 h-6 w-6 text-tape"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-rose-deep/15 bg-white/70 px-3.5 py-1 sm:gap-2.5 sm:px-4 font-stamp text-[0.78rem] sm:text-base tracking-[0.1em] sm:tracking-[0.18em] text-ink-soft uppercase shadow-[0_2px_10px_rgba(201,59,111,0.08)]"
          >
            <HeartDoodle className="h-3 w-3 shrink-0 text-rose-deep" />
            <span className="whitespace-nowrap">{LETTER.eyebrow}</span>
            <HeartDoodle className="h-3 w-3 shrink-0 text-rose-deep" />
          </motion.p>

          <div id="letter-heading">
            <StaggerText
              as="h1"
              text={`${LETTER.titlePrefix} ${LETTER.titleYear}`}
              italicLastWord
              active={ready}
              delay={0.22}
              className="font-display font-semibold tracking-[-0.025em] lining-nums leading-[1.14] text-[clamp(2.9rem,8.5vw,6.25rem)] text-ink"
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-10 sm:mt-12 flex flex-col items-center gap-2 text-ink-muted"
            aria-hidden="true"
          >
            <span className="font-hand text-xl sm:text-2xl text-ink-soft">
              gulir pelan ya, sayangku ♡
            </span>
            <motion.span
              animate={ready ? { y: [0, 5, 0] } : { y: 0 }}
              transition={{
                repeat: Infinity,
                duration: 2.1,
                ease: "easeInOut",
              }}
              className="inline-block h-8 w-px bg-rose-deep/35"
            />
          </motion.div>
        </header>

        {/* Handwritten New Year Letter on rosy ruled paper */}
        {/* Attach IntersectionObserver to unclipped wrapper so clipPath never blocks whileInView */}
        <div ref={letterRef} className="relative mx-auto max-w-2xl -rotate-[0.6deg]">
          {/* Washi tape pinning the top of the letter */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={
              letterInView
                ? { opacity: 1, scale: 1, rotate: -2.5 }
                : { opacity: 0, scale: 0.85, rotate: -4 }
            }
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="washi absolute -top-3.5 left-1/2 z-20 -translate-x-1/2"
          />

          {/* Cute coquette ribbon bow on the top-right corner */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.75, rotate: 6 }}
            animate={
              letterInView
                ? { opacity: 1, scale: 1, rotate: 12 }
                : { opacity: 0, scale: 0.75, rotate: 6 }
            }
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-5 -right-3 sm:-right-5 z-30"
          >
            <RibbonBow className="h-10 w-16 sm:h-12 sm:w-20 drop-shadow-[0_4px_8px_rgba(160,55,95,0.22)]" />
          </motion.div>

          {/* Unfurling ruled paper sheet (top-to-bottom reveal via clipPath) */}
          <motion.article
            initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.6 }}
            animate={
              letterInView
                ? { clipPath: "inset(0 0 0% 0)", opacity: 1 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 0.6 }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="ruled relative rounded-[10px] border border-rose-deep/15 px-6 pt-12 pb-12 sm:pl-16 sm:pr-12 sm:pt-14 sm:pb-16 shadow-[0_22px_50px_-24px_rgba(160,55,95,0.28),0_3px_10px_rgba(160,55,95,0.08)]"
          >
            {/* Subtle corner date stamp */}
            <div className="mb-8 flex items-center justify-between gap-3 border-b border-dashed border-rose-deep/20 pb-3">
              <span className="inline-flex items-center gap-1.5 font-stamp text-sm tracking-[0.14em] sm:tracking-[0.18em] text-ink-muted uppercase">
                <HeartDoodle className="h-3 w-3 shrink-0 text-rose-deep/75" />
                catatan kecil buat sayangku
              </span>
              <span className="shrink-0 whitespace-nowrap font-stamp text-sm sm:text-base tracking-[0.14em] text-stamp">
                {LETTER.dateStamp}
              </span>
            </div>

            <motion.div
              variants={paragraphListVariants}
              initial="hidden"
              animate={letterInView ? "show" : "hidden"}
              className="font-hand text-[1.58rem] sm:text-[1.82rem] leading-[2.5rem] text-[#512338] space-y-6"
            >
              <motion.p
                variants={paragraphVariants}
                className="font-semibold text-ink"
              >
                {LETTER.greeting}
              </motion.p>

              {LETTER.paragraphs.map((paragraph, idx) => (
                <motion.p key={idx} variants={paragraphVariants}>
                  {paragraph}
                </motion.p>
              ))}

              <motion.div
                variants={paragraphVariants}
                className="pt-4 flex flex-col items-start"
              >
                <p className="text-ink-soft">{LETTER.signOff}</p>
                <div className="relative mt-2 inline-block">
                  <p className="inline-flex items-center gap-2 text-[2rem] sm:text-[2.3rem] font-bold leading-tight text-ink">
                    <span>{LETTER.signature}</span>
                    <HeartDoodle className="h-6 w-6 text-rose-deep/85 -rotate-6" />
                  </p>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 150 18"
                    fill="none"
                    className="mt-0.5 h-4 w-32 sm:w-40 text-stamp/75"
                  >
                    <motion.path
                      d="M4 12 C 38 4, 86 16, 146 6"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        letterInView
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.9,
                        delay: 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </svg>
                </div>
              </motion.div>
            </motion.div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
