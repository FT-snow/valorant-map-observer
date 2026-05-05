"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const beats = [
  {
    label: "Phase 01",
    title: "Default pressure",
    body: "A good round does not rush the site. It stretches the first layer until the defense reveals where it is actually thin.",
    note: "Read the first utility cycle, not the first contact ping.",
  },
  {
    label: "Phase 02",
    title: "Pivot window",
    body: "The second wave matters more than the opener. Observer value comes from catching the moment a fake becomes a real map move.",
    note: "On Bind this can be a teleporter pivot. On Haven it can be a late Garage or Window punish.",
  },
  {
    label: "Phase 03",
    title: "Retake clamp",
    body: "Retakes are won when side pockets are reclaimed before the flood. The cleanest camera read is always the lane before the bodies swing.",
    note: "Look for Heaven, Lamps, Hookah, Garage, and Link before calling the site hold stable.",
  },
];

export function TacticalScroll() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current || !stage.current) {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set("[data-briefing-frame]", { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      const frames = gsap.utils.toArray<HTMLElement>("[data-briefing-frame]");
      const steps = gsap.utils.toArray<HTMLElement>("[data-briefing-step]");
      const pathGroups = frames.map((frame) => Array.from(frame.querySelectorAll<SVGPathElement>("path")));

      gsap.set(frames, { autoAlpha: 0, y: 28, scale: 1.04 });
      gsap.set("[data-briefing-progress]", { scaleX: 0, transformOrigin: "left center" });

      pathGroups.forEach((paths) => {
        paths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        });
      });

      ScrollTrigger.create({
        trigger: root.current,
        start: "top top+=84",
        end: "bottom bottom",
        pin: stage.current,
      });

      function activateFrame(index: number) {
        frames.forEach((frame, frameIndex) => {
          const active = frameIndex === index;
          gsap.to(frame, {
            autoAlpha: active ? 1 : 0,
            y: active ? 0 : -18,
            scale: active ? 1 : 0.985,
            duration: 0.55,
            ease: "power2.out",
            overwrite: true,
          });
        });

        gsap.to(`[data-briefing-progress='${index}']`, {
          scaleX: 1,
          duration: 0.6,
          ease: "power2.out",
          overwrite: true,
        });

        pathGroups[index]?.forEach((path, pathIndex) => {
          const length = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 0.75,
              delay: pathIndex * 0.08,
              ease: "power2.out",
              overwrite: true,
            },
          );
        });
      }

      activateFrame(0);

      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top center",
          end: "bottom center",
          toggleClass: { targets: step, className: "is-active" },
          onEnter: () => activateFrame(index),
          onEnterBack: () => activateFrame(index),
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="briefing-scroll" ref={root}>
      <div className="briefing-scroll__layout">
        <div className="briefing-scroll__copy">
          <div className="briefing-scroll__intro">
            <span className="eyebrow eyebrow--signal">Scroll briefing</span>
            <h2>Now the motion is doing real work.</h2>
            <p>
              This section is pinned with ScrollTrigger on purpose. It breaks the observer logic into the
              three beats that usually decide a professional round.
            </p>
          </div>

          <div className="briefing-scroll__steps">
            {beats.map((beat, index) => (
              <article className="briefing-step" data-briefing-step key={beat.title}>
                <div className="briefing-step__rail">
                  <span>{beat.label}</span>
                  <div className="briefing-step__progress">
                    <i data-briefing-progress={index} />
                  </div>
                </div>
                <div className="briefing-step__body">
                  <h3>{beat.title}</h3>
                  <p>{beat.body}</p>
                  <small>{beat.note}</small>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="briefing-scroll__stage-wrap">
          <div className="briefing-scroll__stage" ref={stage}>
            <div className="briefing-frame briefing-frame--haven" data-briefing-frame>
              <div className="briefing-frame__grid" />
              <div className="briefing-frame__panel">
                <span>Haven / default shell</span>
                <strong>A Lobby + Window + Garage</strong>
                <p>Keep three lanes breathing until the defender count actually bends.</p>
              </div>
              <svg viewBox="0 0 520 360" aria-hidden="true">
                <rect x="32" y="32" width="160" height="96" rx="14" />
                <rect x="162" y="124" width="124" height="90" rx="14" />
                <rect x="286" y="88" width="132" height="120" rx="14" />
                <rect x="144" y="214" width="118" height="90" rx="14" />
                <rect x="286" y="220" width="160" height="96" rx="14" />
                <path d="M64 192 C144 182, 198 164, 274 152" />
                <path d="M92 248 C166 264, 216 262, 318 270" />
                <path d="M142 114 C230 104, 280 104, 374 126" />
              </svg>
            </div>

            <div className="briefing-frame briefing-frame--bind" data-briefing-frame>
              <div className="briefing-frame__grid" />
              <div className="briefing-frame__panel">
                <span>Bind / pivot shell</span>
                <strong>Showers fake into teleporter timing</strong>
                <p>The map changes the second the fake is believed before the recovery finishes.</p>
              </div>
              <svg viewBox="0 0 520 360" aria-hidden="true">
                <rect x="42" y="102" width="146" height="102" rx="14" />
                <rect x="190" y="42" width="118" height="118" rx="14" />
                <rect x="204" y="176" width="132" height="94" rx="14" />
                <rect x="338" y="84" width="140" height="122" rx="14" />
                <rect x="340" y="222" width="146" height="92" rx="14" />
                <circle cx="316" cy="102" r="18" />
                <circle cx="332" cy="244" r="18" />
                <path d="M80 150 C164 134, 214 106, 286 100" />
                <path d="M92 186 C180 214, 244 228, 328 246" />
                <path d="M320 106 C320 132, 320 176, 332 226" />
              </svg>
            </div>

            <div className="briefing-frame briefing-frame--retake" data-briefing-frame>
              <div className="briefing-frame__grid" />
              <div className="briefing-frame__panel">
                <span>Retake clamp</span>
                <strong>Reclaim side pocket before site flood</strong>
                <p>Heaven, Lamps, Hookah, Garage. Those lanes tell the real retake story before the scoreboard does.</p>
              </div>
              <svg viewBox="0 0 520 360" aria-hidden="true">
                <rect x="58" y="84" width="130" height="120" rx="14" />
                <rect x="200" y="56" width="126" height="94" rx="14" />
                <rect x="224" y="188" width="126" height="96" rx="14" />
                <rect x="360" y="94" width="102" height="170" rx="14" />
                <path d="M108 142 C180 146, 230 124, 278 102" />
                <path d="M406 128 C356 150, 320 196, 290 238" />
                <path d="M118 178 C180 202, 226 224, 284 238" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="briefing-scroll__footer">
        <Link className="button button--primary" href="/maps/haven/observer">
          Open live observer
        </Link>
        <Link className="button button--ghost" href="/maps">
          Browse all rotation maps
        </Link>
      </div>
    </section>
  );
}
