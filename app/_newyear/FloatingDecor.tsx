"use client";

import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  FlowerDoodle,
  HeartDoodle,
  HeartOutlineDoodle,
  RibbonBow,
  SparkleDoodle,
  StarDoodle,
} from "./Doodles";

type DecorKind = "heart" | "heart-outline" | "sparkle" | "flower" | "star" | "bow";

interface DecorItem {
  id: string;
  kind: DecorKind;
  /** Horizontal position in % */
  left: string;
  /** Vertical position inside viewport in % */
  top: string;
  /** Size class */
  size: string;
  /** Soft translucent color class */
  color: string;
  /** Initial rotation in deg */
  rotate: number;
  /** Upward parallax travel in px as page scrolls from 0 → 1 */
  speed: number;
  /** Subtle rotation drift while scrolling */
  spin: number;
  /** CSS bob animation delay */
  delay: string;
  /** Hide some elements on tiny mobile screens to keep reading clean */
  desktopOnly?: boolean;
}

const ITEMS: DecorItem[] = [
  // Left side column (fills empty left margins nicely)
  { id: "l1", kind: "heart", left: "4%", top: "10%", size: "h-11 w-11", color: "text-rose-deep/20", rotate: -14, speed: 240, spin: -18, delay: "0s" },
  { id: "l2", kind: "sparkle", left: "10%", top: "24%", size: "h-8 w-8", color: "text-tape/60", rotate: 10, speed: 150, spin: 35, delay: "0.6s", desktopOnly: true },
  { id: "l3", kind: "flower", left: "3%", top: "40%", size: "h-12 w-12", color: "text-[#f7a8c4]/45", rotate: 18, speed: 300, spin: 42, delay: "1.1s" },
  { id: "l4", kind: "heart-outline", left: "12%", top: "56%", size: "h-10 w-10", color: "text-rose-deep/22", rotate: -10, speed: 200, spin: 14, delay: "0.3s", desktopOnly: true },
  { id: "l5", kind: "bow", left: "2.5%", top: "72%", size: "h-9 w-14 opacity-45", color: "", rotate: -12, speed: 260, spin: -12, delay: "1.4s", desktopOnly: true },
  { id: "l6", kind: "star", left: "9%", top: "86%", size: "h-8 w-8", color: "text-[#f48fb1]/45", rotate: 12, speed: 190, spin: 28, delay: "0.9s" },
  { id: "l7", kind: "heart", left: "17%", top: "95%", size: "h-7 w-7", color: "text-rose-deep/18", rotate: -20, speed: 340, spin: -22, delay: "0.2s", desktopOnly: true },

  // Right side column (fills empty right margins nicely)
  { id: "r1", kind: "sparkle", left: "89%", top: "9%", size: "h-9 w-9", color: "text-rose-deep/25", rotate: 8, speed: 180, spin: -30, delay: "0.4s" },
  { id: "r2", kind: "heart", left: "93%", top: "26%", size: "h-12 w-12", color: "text-[#f28eb2]/35", rotate: 16, speed: 280, spin: 20, delay: "1.0s" },
  { id: "r3", kind: "heart-outline", left: "84%", top: "42%", size: "h-9 w-9", color: "text-rose-deep/22", rotate: 12, speed: 210, spin: -16, delay: "0.7s", desktopOnly: true },
  { id: "r4", kind: "flower", left: "91%", top: "58%", size: "h-11 w-11", color: "text-[#f7a8c4]/50", rotate: -14, speed: 320, spin: -38, delay: "0.1s" },
  { id: "r5", kind: "star", left: "82%", top: "74%", size: "h-7 w-7", color: "text-rose-deep/22", rotate: -8, speed: 170, spin: 26, delay: "1.3s", desktopOnly: true },
  { id: "r6", kind: "heart", left: "90%", top: "88%", size: "h-10 w-10", color: "text-rose-deep/20", rotate: 14, speed: 250, spin: 18, delay: "0.5s" },
  { id: "r7", kind: "bow", left: "85%", top: "102%", size: "h-8 w-13 opacity-40", color: "", rotate: 10, speed: 360, spin: 16, delay: "1.6s", desktopOnly: true },

  // Extra subtle inner-margin accents (deeper parallax so they drift past as you scroll)
  { id: "m1", kind: "heart", left: "23%", top: "68%", size: "h-6 w-6", color: "text-tape/50", rotate: -8, speed: 380, spin: -24, delay: "0.8s", desktopOnly: true },
  { id: "m2", kind: "sparkle", left: "75%", top: "30%", size: "h-6 w-6", color: "text-rose-deep/20", rotate: 14, speed: 260, spin: 40, delay: "1.2s", desktopOnly: true },
  { id: "m3", kind: "heart-outline", left: "72%", top: "82%", size: "h-8 w-8", color: "text-tape/55", rotate: -12, speed: 310, spin: -18, delay: "0.4s", desktopOnly: true },
  { id: "m4", kind: "flower", left: "21%", top: "18%", size: "h-7 w-7", color: "text-[#f9b6ce]/45", rotate: 6, speed: 290, spin: 32, delay: "1.5s", desktopOnly: true },
  { id: "b1", kind: "heart", left: "6%", top: "110%", size: "h-10 w-10", color: "text-rose-deep/20", rotate: 12, speed: 380, spin: -16, delay: "0.6s" },
  { id: "b2", kind: "flower", left: "92%", top: "114%", size: "h-11 w-11", color: "text-[#f7a8c4]/48", rotate: -10, speed: 410, spin: 34, delay: "1.1s" },
  { id: "b3", kind: "sparkle", left: "14%", top: "118%", size: "h-7 w-7", color: "text-rose-deep/24", rotate: 8, speed: 360, spin: -28, delay: "0.3s", desktopOnly: true },
];

function renderIcon(item: DecorItem) {
  switch (item.kind) {
    case "heart":
      return <HeartDoodle className={`${item.size} ${item.color}`} />;
    case "heart-outline":
      return <HeartOutlineDoodle className={`${item.size} ${item.color}`} />;
    case "sparkle":
      return <SparkleDoodle className={`${item.size} ${item.color}`} />;
    case "flower":
      return <FlowerDoodle className={`${item.size} ${item.color}`} />;
    case "star":
      return <StarDoodle className={`${item.size} ${item.color}`} />;
    case "bow":
      return <RibbonBow className={item.size} />;
  }
}

function ParallaxItem({
  item,
  scrollYProgress,
}: {
  item: DecorItem;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Scrolling down moves elements smoothly upward (-speed px)
  const y = useTransform(scrollYProgress, [0, 1], [0, -item.speed]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [item.rotate, item.rotate + item.spin],
  );

  return (
    <motion.div
      style={{
        left: item.left,
        top: item.top,
        y,
        rotate,
      }}
      className={`absolute will-change-transform ${
        item.desktopOnly ? "hidden md:block" : "block"
      }`}
    >
      <div
        style={
          {
            "--float-rot": "0deg",
            animationDelay: item.delay,
          } as CSSProperties
        }
        className="animate-soft-float"
      >
        {renderIcon(item)}
      </div>
    </motion.div>
  );
}

export function FloatingDecor() {
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {ITEMS.map((item) => (
        <ParallaxItem
          key={item.id}
          item={item}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}
