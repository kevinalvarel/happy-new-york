"use client";

import { motion, stagger, type Variants } from "motion/react";
import { GOALS, GOALS_META, type PaperTone } from "./content";
import { HeartDoodle, SparkleDoodle } from "./Doodles";
import { StaggerText } from "./StaggerText";
import { GOAL_CLIPS } from "./torn";

const TONE_CLASS: Record<PaperTone, string> = {
  cream: "bg-cream",
  kraft: "bg-kraft",
  white: "bg-[#FFFFFF]",
  blush: "bg-blush",
};

const listVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: stagger(0.085),
    },
  },
};

const noteVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 44,
    scale: 0.88,
  },
  show: (rotate: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotate,
    transition: {
      type: "spring",
      bounce: 0.34,
      stiffness: 220,
      damping: 20,
    },
  }),
};

function HeartPin() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center"
    >
      <HeartDoodle className="h-7 w-7 text-pin drop-shadow-[0_3px_4px_rgba(95,24,54,0.32)]" />
    </span>
  );
}

export function Goals() {
  return (
    <section
      id="goals"
      aria-labelledby="goals-heading"
      className="relative px-5 py-24 sm:px-8 sm:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl">
        <header className="relative mx-auto mb-16 sm:mb-20 max-w-xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 font-stamp text-sm tracking-[0.22em] text-ink-muted uppercase">
            <SparkleDoodle className="h-3.5 w-3.5 text-rose-deep/70" />
            {GOALS_META.eyebrow}
            <SparkleDoodle className="h-3.5 w-3.5 text-rose-deep/70" />
          </p>
          <div id="goals-heading">
            <StaggerText
              as="h2"
              text={GOALS_META.title}
              className="font-hand text-[clamp(2.9rem,7.8vw,4.5rem)] font-bold leading-[1.16] text-ink"
            />
          </div>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-soft">
            {GOALS_META.subtitle}
          </p>
        </header>

        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-wrap justify-center gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-14 md:gap-x-10"
        >
          {GOALS.map((goal, index) => {
            const clipPath = GOAL_CLIPS[index % GOAL_CLIPS.length];
            const offsetClass =
              index % 3 === 1
                ? "md:translate-y-7"
                : index % 3 === 2
                  ? "md:-translate-y-2"
                  : "";

            return (
              <motion.li
                key={goal.id}
                custom={goal.rotate}
                variants={noteVariants}
                tabIndex={0}
                whileHover={{
                  scale: 1.055,
                  rotate: goal.rotate * 0.28,
                  y: -8,
                  zIndex: 30,
                  transition: { type: "spring", stiffness: 320, damping: 20 },
                }}
                whileFocus={{
                  scale: 1.055,
                  rotate: goal.rotate * 0.28,
                  y: -8,
                  zIndex: 30,
                  transition: { type: "spring", stiffness: 320, damping: 20 },
                }}
                whileTap={{ scale: 1.02 }}
                className={`torn-shadow relative w-[min(100%,15.5rem)] sm:w-[16rem] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-rose-deep/50 rounded-xs ${offsetClass}`}
              >
                {goal.attach === "tape" ? (
                  <span
                    aria-hidden="true"
                    className={`washi ${
                      goal.tapeVariant === "cool" ? "washi-cool" : ""
                    } absolute -top-3 left-1/2 z-20 -translate-x-1/2 ${
                      index % 2 === 0 ? "-rotate-3" : "rotate-3"
                    }`}
                  />
                ) : (
                  <HeartPin />
                )}

                <div
                  style={{ clipPath }}
                  className={`${TONE_CLASS[goal.tone]} relative px-6 pt-9 pb-8 min-h-[10.75rem] flex flex-col justify-between`}
                >
                  <span className="inline-flex items-center gap-1 font-stamp text-sm tracking-[0.18em] text-rose-deep/80">
                    <HeartDoodle className="h-3 w-3" />
                    {goal.tag}
                  </span>
                  <p className="mt-3 font-hand text-[1.58rem] sm:text-[1.7rem] leading-[1.22] text-ink">
                    {goal.text}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
