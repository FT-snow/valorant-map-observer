"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { MapSummary } from "@/types/map";
import { gsap, useGSAP } from "@/lib/gsap";

type HeroSceneProps = {
  featuredMaps: MapSummary[];
};

export function HeroScene({ featuredMaps }: HeroSceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current) {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set("[data-hero-copy], [data-hero-map], [data-hero-panel]", { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        "[data-hero-copy]",
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.12, ease: "power3.out" },
      );

      gsap.fromTo(
        "[data-hero-map]",
        { autoAlpha: 0, y: 34, scale: 1.04 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 1.05, stagger: 0.12, ease: "power3.out", delay: 0.15 },
      );

      gsap.fromTo(
        "[data-hero-panel]",
        { autoAlpha: 0, x: 16 },
        { autoAlpha: 1, x: 0, duration: 0.8, ease: "power2.out", delay: 0.3 },
      );

      gsap.to("[data-hero-scan]", {
        yPercent: 180,
        duration: 5.5,
        repeat: -1,
        ease: "none",
      });

      gsap.to("[data-hero-map='primary']", {
        yPercent: -12,
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to("[data-hero-map='secondary']", {
        yPercent: -6,
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });
    },
    { scope: root },
  );

  return (
    <section className="hero-scene" ref={root}>
      <div className="hero-scene__scan" data-hero-scan />

      <div className="hero-scene__copy">
        <span className="eyebrow eyebrow--signal" data-hero-copy>
          Ranked broadcast / VCT lens
        </span>
        <h1 data-hero-copy>Now it reads like a tactical broadcast, not the last monochrome demo.</h1>
        <p data-hero-copy>
          Real map silhouettes. Stronger motion. Cleaner route focus. Haven and Bind launch as a dark observer desk
          built around actual Valorant map imagery and pro-play decision points.
        </p>
        <div className="hero-scene__actions" data-hero-copy>
          <Link className="button button--primary" href="/maps">
            Open ranked archive
          </Link>
          <Link className="button button--ghost" href="/maps/bind/observer">
            View live observer
          </Link>
        </div>
      </div>

      <div className="hero-scene__stage">
        <article className="hero-map hero-map--primary" data-hero-map="primary">
          {featuredMaps[0] ? (
            <Image alt="Haven splash" fill priority sizes="(max-width: 1220px) 100vw, 32vw" src={featuredMaps[0].splash} />
          ) : null}
          <div className="hero-map__overlay" />
          <div className="hero-map__meta">
            <span>Launch map 01</span>
            <strong>{featuredMaps[0]?.name}</strong>
            <p>{featuredMaps[0]?.tagline}</p>
          </div>
        </article>

        <article className="hero-map hero-map--secondary" data-hero-map="secondary">
          {featuredMaps[1] ? (
            <Image alt="Bind splash" fill priority sizes="(max-width: 1220px) 100vw, 28vw" src={featuredMaps[1].splash} />
          ) : null}
          <div className="hero-map__overlay" />
          <div className="hero-map__meta">
            <span>Launch map 02</span>
            <strong>{featuredMaps[1]?.name}</strong>
            <p>{featuredMaps[1]?.tagline}</p>
          </div>
        </article>

        <aside className="hero-panel" data-hero-panel>
          <span>Observer stack</span>
          <strong>Map / Agent / Strategy / Route layer</strong>
          <p>
            Clear route overlays, actual map silhouettes, and a UI language closer to a VCT prep desk than an editorial landing page.
          </p>
          <div className="hero-panel__list">
            <div>
              <b>07</b>
              <span>ranked maps in archive</span>
            </div>
            <div>
              <b>02</b>
              <span>fully live now</span>
            </div>
            <div>
              <b>VCT</b>
              <span>strategy tone</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
