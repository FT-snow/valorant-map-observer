"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { MapDetail } from "@/types/map";

type MapStoryScrollProps = {
  map: MapDetail;
};

export function MapStoryScroll({ map }: MapStoryScrollProps) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current || !stage.current) {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set("[data-map-frame]", { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      const frames = gsap.utils.toArray<HTMLElement>("[data-map-frame]");
      const steps = gsap.utils.toArray<HTMLElement>("[data-map-step]");
      const frameGrids = gsap.utils.toArray<HTMLElement>("[data-map-grid]");

      gsap.set(frames, { autoAlpha: 0, y: 18, scale: 1.02 });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top+=92",
        end: "bottom bottom",
        pin: stage.current,
      });

      function activateFrame(index: number) {
        frames.forEach((frame, frameIndex) => {
          const active = frameIndex === index;
          gsap.to(frame, {
            autoAlpha: active ? 1 : 0,
            y: active ? 0 : -16,
            scale: active ? 1 : 0.99,
            duration: 0.55,
            ease: "power2.out",
            overwrite: true,
          });
        });

        const grid = frameGrids[index];
        if (grid) {
          gsap.fromTo(
            grid,
            { backgroundPosition: "0px 0px" },
            { backgroundPosition: "38px 38px", duration: 0.9, ease: "power2.out", overwrite: true },
          );
        }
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
    <section className="map-story" ref={root}>
      <div className="map-story__grid">
        <div className="map-story__copy">
          <span className="eyebrow eyebrow--signal">Pinned map story</span>
          <h2>{map.name} in three camera beats.</h2>
          <p>
            This section is intentionally pinned so the UI behaves more like a tactical replay than a static article.
          </p>

          <div className="map-story__steps">
            {map.sites.map((site, index) => (
              <article className="map-story__step" data-map-step key={site.id}>
                <span>{`0${index + 1}`}</span>
                <div>
                  <strong>{site.name} site</strong>
                  <p>{site.pressure}</p>
                  <small>{site.note}</small>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="map-story__stage-wrap">
          <div className="map-story__stage" ref={stage}>
            {map.sites.map((site, index) => (
              <div className="map-story__frame" data-map-frame key={site.id}>
                <span>{`Site ${site.name}`}</span>
                <strong>{site.attackPriority}</strong>
                <p>{site.defensePriority}</p>
                <div className="map-story__frame-grid" aria-hidden="true" data-map-grid>
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
                <div className="map-story__frame-index">{`0${index + 1}`}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
