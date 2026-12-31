"use client";

import { motion, stagger, type Variants } from "motion/react";

interface StaggerTextProps {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  italicLastWord?: boolean;
  /** When provided, drives animation from parent state instead of viewport scroll */
  active?: boolean;
  delay?: number;
}

const charVariants: Variants = {
  hidden: {
    y: "145%",
    opacity: 0,
  },
  show: {
    y: "0%",
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 26,
      mass: 0.85,
    },
  },
};

export function StaggerText({
  text,
  as = "h2",
  className = "",
  italicLastWord = false,
  active,
  delay = 0,
}: StaggerTextProps) {
  const words = text.split(" ");
  const MotionTag = motion[as];

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        delayChildren: stagger(0.032, { startDelay: delay }),
      },
    },
  };

  const triggerProps =
    active !== undefined
      ? { animate: active ? "show" : "hidden" }
      : {
          whileInView: "show",
          viewport: { once: true, amount: 0.2 },
        };

  return (
    <MotionTag
      aria-label={text}
      variants={containerVariants}
      initial="hidden"
      {...triggerProps}
      className={`flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-[0.06em] ${className}`}
    >
      {words.map((word, wordIndex) => {
        const isLast = italicLastWord && wordIndex === words.length - 1;
        return (
          <span
            key={`${word}-${wordIndex}`}
            aria-hidden="true"
            /* Generous padding balanced with negative margins prevents clipping italic swashes, serif curves, and cursive descenders */
            className={`inline-flex overflow-hidden pt-[0.24em] -mt-[0.24em] pb-[0.3em] -mb-[0.3em] pl-[0.2em] -ml-[0.2em] pr-[0.32em] -mr-[0.32em] align-baseline ${
              isLast ? "italic text-rose-deep" : ""
            }`}
          >
            {Array.from(word).map((char, charIndex) => (
              <motion.span
                key={`${wordIndex}-${charIndex}`}
                variants={charVariants}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))}
          </span>
        );
      })}
    </MotionTag>
  );
}
