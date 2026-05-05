"use client";

import { useRef } from "react";
import { clsx } from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current) {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set(root.current, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        root.current,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 86%",
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <div className={clsx("reveal-block", className)} ref={root}>
      {children}
    </div>
  );
}
