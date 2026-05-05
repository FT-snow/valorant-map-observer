"use client";

import Image from "next/image";
import { useState } from "react";
import type { MapPreview, MapSummary } from "@/types/map";

type PreviewObserverStageProps = {
  map: MapSummary;
  preview: MapPreview;
};

export function PreviewObserverStage({ map, preview }: PreviewObserverStageProps) {
  const [activeMarkerId, setActiveMarkerId] = useState(preview.observerMarkers[0]?.id ?? "");
  const activeMarker = preview.observerMarkers.find((marker) => marker.id === activeMarkerId) ?? preview.observerMarkers[0];

  return (
    <section className="preview-observer-stage">
      <div className="preview-observer-stage__canvas">
        <Image alt={`${map.name} map layout`} fill priority sizes="(max-width: 1220px) 100vw, 54vw" src={map.displayIcon} />
        <div className="preview-observer-stage__grid" aria-hidden="true" />
        <div className="preview-observer-stage__vignette" aria-hidden="true" />

        {preview.observerMarkers.map((marker) => (
          <button
            key={marker.id}
            className={`preview-observer-stage__marker${activeMarker?.id === marker.id ? " preview-observer-stage__marker--active" : ""}`}
            onClick={() => setActiveMarkerId(marker.id)}
            style={{ left: `${marker.point.x}%`, top: `${marker.point.y}%` }}
            type="button"
          >
            <span>{marker.name}</span>
          </button>
        ))}
      </div>

      <div className="preview-observer-stage__sidebar">
        <article className="overview-panel overview-panel--signal">
          <span className="overview-panel__label">Active point</span>
          <h2>{activeMarker?.name}</h2>
          <p>{activeMarker?.note}</p>
        </article>

        <article className="overview-panel">
          <span className="overview-panel__label">Observer focus</span>
          <ul className="list-block">
            {preview.observerFocus.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
