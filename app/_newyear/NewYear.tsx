"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { Splash } from "./Splash";
import { Letter } from "./Letter";
import { Goals } from "./Goals";
import { PhotoDump } from "./PhotoDump";
import { Footer } from "./Footer";
import { FloatingDecor } from "./FloatingDecor";

export function NewYear() {
  const [closing, setClosing] = useState(false);
  const [opened, setOpened] = useState(false);

  // Lock page scrolling while the splash screen is active
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (!opened) {
      const prevHtmlOverflow = html.style.overflow;
      const prevBodyOverflow = body.style.overflow;
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";

      return () => {
        html.style.overflow = prevHtmlOverflow;
        body.style.overflow = prevBodyOverflow;
      };
    }

    html.style.overflow = "";
    body.style.overflow = "";
  }, [opened]);

  const handleOpen = () => {
    window.scrollTo(0, 0);
    setClosing(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => setOpened(true)}>
        {!closing && <Splash key="splash" onOpen={handleOpen} />}
      </AnimatePresence>

      <main
        inert={!opened}
        className="relative min-h-screen bg-paper text-ink"
      >
        <FloatingDecor />
        <div className="relative z-10">
          <Letter ready={closing || opened} />
          <Goals />
          <PhotoDump />
          <Footer />
        </div>
      </main>
    </MotionConfig>
  );
}

