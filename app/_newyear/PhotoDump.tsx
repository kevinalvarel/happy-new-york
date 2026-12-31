"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { PHOTOS, PHOTOS_META } from "./content";
import { HeartDoodle } from "./Doodles";
import { StaggerText } from "./StaggerText";

export function PhotoDump() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section
      id="photos"
      aria-labelledby="photos-heading"
      className="table-dots relative border-y border-rose-deep/10 bg-paper-warm/50 px-5 py-24 sm:px-8 sm:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-16 sm:mb-24 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 font-stamp text-sm tracking-[0.22em] text-ink-muted uppercase">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-stamp shadow-[0_0_6px_rgba(230,69,123,0.85)]"
            />
            {PHOTOS_META.eyebrow}
          </p>
          <div id="photos-heading">
            <StaggerText
              as="h2"
              text={PHOTOS_META.title}
              className="font-display font-semibold tracking-[-0.02em] leading-[1.15] text-[clamp(2.25rem,6vw,3.75rem)] text-ink"
            />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-ink-soft">
            {PHOTOS_META.subtitle}
          </p>
        </header>

        {/* Scattered overlapping table collage */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-0 gap-y-6 px-2 sm:px-4 md:grid-cols-4 md:gap-y-12 md:px-6">
          {PHOTOS.map((photo, index) => {
            const isLifted = hoveredId === photo.id || activeId === photo.id;
            const scatterVars = {
              "--ox": `${photo.offsetX}px`,
              "--oy": `${photo.offsetY}px`,
            } as CSSProperties;

            return (
              <motion.div
                key={photo.id}
                initial={{
                  opacity: 0,
                  y: -110,
                  scale: 1.14,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  bounce: 0.26,
                  stiffness: 155,
                  damping: 17,
                  delay: index * 0.08,
                }}
                style={{ zIndex: isLifted ? 40 : 10 + index }}
                className="relative -mx-1 sm:-mx-2 md:-mx-3"
              >
                <div style={scatterVars} className="photo-scatter">
                  <motion.figure
                    tabIndex={0}
                    role="button"
                    aria-pressed={activeId === photo.id}
                    aria-label={`${photo.caption} — ${photo.date}`}
                    onHoverStart={() => setHoveredId(photo.id)}
                    onHoverEnd={() =>
                      setHoveredId((cur) => (cur === photo.id ? null : cur))
                    }
                    onFocus={() => setHoveredId(photo.id)}
                    onBlur={() =>
                      setHoveredId((cur) => (cur === photo.id ? null : cur))
                    }
                    onClick={() =>
                      setActiveId((cur) => (cur === photo.id ? null : photo.id))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId((cur) =>
                          cur === photo.id ? null : photo.id,
                        );
                      }
                    }}
                    initial={{ rotate: photo.rotate + (index % 2 === 0 ? 10 : -10) }}
                    animate={{
                      rotate: isLifted ? 0 : photo.rotate,
                      scale: isLifted ? 1.07 : 1,
                      y: isLifted ? -6 : 0,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 20,
                    }}
                    className={`group relative cursor-pointer bg-[#fffcfd] p-2 pb-9 sm:p-2.5 sm:pb-11 rounded-[6px] border border-rose-deep/12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-deep/60 transition-shadow duration-300 ${
                      isLifted
                        ? "shadow-[0_26px_48px_-14px_rgba(160,55,95,0.34),0_6px_14px_rgba(160,55,95,0.14)]"
                        : "shadow-[0_12px_26px_-12px_rgba(160,55,95,0.24),0_2px_6px_rgba(160,55,95,0.08)]"
                    }`}
                  >
                    {/* Little heart sticker on alternating polaroids */}
                    {index % 3 === 0 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2.5 -right-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-blush shadow-[0_2px_6px_rgba(160,55,95,0.22)] ring-2 ring-white rotate-12"
                      >
                        <HeartDoodle className="h-3.5 w-3.5 text-rose-deep" />
                      </span>
                    )}

                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[#3a1d2a]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 767px) 46vw, 24vw"
                        className="object-cover contrast-[1.06] saturate-[1.12] brightness-[1.03] transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {/* Early-2000s flash & rosy lens vignette */}
                      <div
                        aria-hidden="true"
                        className="digicam-flash pointer-events-none absolute inset-0"
                      />
                      <div
                        aria-hidden="true"
                        className="digicam-vignette pointer-events-none absolute inset-0"
                      />
                      {/* Subtle dark bottom scrim so date stamp stays legible on bright shots */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#2a0f1c]/65 via-[#2a0f1c]/20 to-transparent"
                      />
                      {/* Rose-pink LCD date stamp */}
                      <span
                        aria-hidden="true"
                        className="stamp-glow pointer-events-none absolute right-2 bottom-1.5 font-stamp text-[0.95rem] sm:text-[1.1rem] tracking-[0.12em] text-[#ffb8d2]"
                      >
                        {photo.date}
                      </span>
                    </div>

                    <figcaption className="mt-2.5 sm:mt-3 text-center font-hand text-[1.22rem] sm:text-[1.42rem] leading-none text-ink-soft">
                      {photo.caption}
                    </figcaption>
                  </motion.figure>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
