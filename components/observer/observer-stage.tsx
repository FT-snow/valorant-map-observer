"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { gsap, useGSAP } from "@/lib/gsap";
import type { LayerId, MapDetail, MapMarker, Side } from "@/types/map";

type ObserverStageProps = {
  map: MapDetail;
};

type LayerState = Record<LayerId, boolean>;

const defaultLayers: LayerState = {
  zones: false,
  callouts: true,
  routes: true,
  chokes: true,
  rotations: true,
};

function routeToPath(points: { x: number; y: number }[]) {
  return points.reduce((path, point, index) => `${path}${index === 0 ? "M" : " L"}${point.x} ${point.y}`, "");
}

export function ObserverStage({ map }: ObserverStageProps) {
  const root = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const [side, setSide] = useState<Side>("attack");
  const [layers, setLayers] = useState<LayerState>(defaultLayers);
  const [activeMarkerId, setActiveMarkerId] = useState(map.callouts[0]?.id ?? "");
  const routesForSide = useMemo(() => map.routes.filter((route) => route.side === side), [map.routes, side]);
  const [activeRouteId, setActiveRouteId] = useState(() => map.routes.find((route) => route.side === "attack")?.id ?? map.routes[0]?.id ?? "");

  const activeRoute = routesForSide.find((route) => route.id === activeRouteId) ?? routesForSide[0] ?? map.routes[0];
  const activeMarker = map.callouts.find((marker) => marker.id === activeMarkerId) ?? map.callouts[0];

  useGSAP(
    () => {
      if (!root.current) {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set("[data-observer-card]", { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        "[data-observer-card]",
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
      );

      gsap.fromTo(
        "[data-stage-image]",
        { scale: 1.06, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.1, ease: "power3.out", delay: 0.2 },
      );
    },
    { scope: root },
  );

  useEffect(() => {
    if (!activePathRef.current) {
      return;
    }

    const length = activePathRef.current.getTotalLength();
    gsap.fromTo(
      activePathRef.current,
      { strokeDasharray: length, strokeDashoffset: length, autoAlpha: 1 },
      { strokeDashoffset: 0, duration: 1.15, ease: "power2.out" },
    );
  }, [activeRouteId, side]);

  function toggleLayer(layer: LayerId) {
    setLayers((current) => ({ ...current, [layer]: !current[layer] }));
  }

  function handleSideChange(nextSide: Side) {
    setSide(nextSide);
    setActiveRouteId(map.routes.find((route) => route.side === nextSide)?.id ?? "");
  }

  function renderMarker(marker: MapMarker, tone: "callout" | "choke") {
    return (
      <button
        key={marker.id}
        className={clsx(
          "observer-stage__marker",
          tone === "callout" ? "observer-stage__marker--callout" : "observer-stage__marker--choke",
          activeMarker?.id === marker.id && "observer-stage__marker--active",
        )}
        onClick={() => setActiveMarkerId(marker.id)}
        style={{ left: `${marker.point.x}%`, top: `${marker.point.y}%` }}
        type="button"
      >
        <span>{marker.name}</span>
      </button>
    );
  }

  return (
    <div className="observer-stage" ref={root}>
      <aside className="observer-stage__panel" data-observer-card>
        <div className="observer-stage__panel-group">
          <span className="eyebrow eyebrow--signal">Observer mode</span>
          <div className="observer-stage__toggle-row">
            {(["attack", "defense"] as Side[]).map((value) => (
              <button
                key={value}
                className={clsx("segmented-button", side === value && "segmented-button--active")}
                onClick={() => handleSideChange(value)}
                type="button"
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div className="observer-stage__panel-group">
          <span className="observer-stage__label">Layers</span>
          <div className="observer-stage__layer-grid">
            {(Object.keys(defaultLayers) as LayerId[]).map((layer) => (
              <button
                key={layer}
                className={clsx("layer-chip", layers[layer] && "layer-chip--active")}
                onClick={() => toggleLayer(layer)}
                type="button"
              >
                {layer}
              </button>
            ))}
          </div>
        </div>

        <div className="observer-stage__panel-group">
          <span className="observer-stage__label">Route stack</span>
          <div className="observer-stage__route-list">
            {routesForSide.map((route) => (
              <button
                key={route.id}
                className={clsx("route-card", route.id === activeRoute.id && "route-card--active")}
                onClick={() => setActiveRouteId(route.id)}
                type="button"
              >
                <strong>{route.title}</strong>
                <span>{route.emphasis}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="observer-stage__panel-group observer-stage__panel-group--note">
          <span className="observer-stage__label">Route read</span>
          <strong>{activeRoute.title}</strong>
          <p>{activeRoute.note}</p>
        </div>
      </aside>

      <div className="observer-stage__canvas" data-observer-card>
        <div className="observer-stage__canvas-head">
          <div>
            <span className="observer-stage__label">{map.name} observer stage</span>
            <strong>{map.controlThesis}</strong>
          </div>
          <span className="observer-stage__meta">Real map silhouette / overlay routes</span>
        </div>

        <div className="observer-stage__map-shell">
          <Image
            alt={`${map.name} map layout`}
            className="observer-stage__map-image"
            data-stage-image="true"
            fill
            priority
            sizes="(max-width: 1220px) 100vw, 52vw"
            src={map.displayIcon}
          />
          <div className="observer-stage__map-vignette" />

          <svg className="observer-stage__overlay" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`${map.name} tactical route overlay`}>
            {layers.routes
              ? routesForSide.map((route) => (
                  <path
                    key={route.id}
                    className={clsx("observer-map__route", route.id === activeRoute.id && "observer-map__route--muted")}
                    d={routeToPath(route.points)}
                  />
                ))
              : null}

            {layers.rotations
              ? map.rotations.map((route) => (
                  <path key={route.id} className="observer-map__rotation" d={routeToPath(route.points)} />
                ))
              : null}

            {activeRoute ? <path ref={activePathRef} className="observer-map__route observer-map__route--active" d={routeToPath(activeRoute.points)} /> : null}
          </svg>

          {layers.callouts ? map.callouts.map((marker) => renderMarker(marker, "callout")) : null}
          {layers.chokes ? map.chokes.map((marker) => renderMarker(marker, "choke")) : null}
        </div>
      </div>

      <aside className="observer-stage__notes" data-observer-card>
        <div className="observer-stage__notes-card observer-stage__notes-card--signal">
          <span className="observer-stage__label">Selected marker</span>
          <strong>{activeMarker?.name ?? "No marker selected"}</strong>
          <p>{activeMarker?.note}</p>
        </div>

        <div className="observer-stage__notes-card">
          <span className="observer-stage__label">Route emphasis</span>
          <p>{activeRoute.emphasis}</p>
        </div>

        <div className="observer-stage__notes-card">
          <span className="observer-stage__label">Choke pressure</span>
          <ul>
            {map.chokes.slice(0, 4).map((marker) => (
              <li key={marker.id}>{marker.note}</li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
