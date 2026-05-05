import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import type { MapSummary } from "@/types/map";

type MapCardProps = {
  map: MapSummary;
};

export function MapCard({ map }: MapCardProps) {
  return (
    <Link className={clsx("map-card", map.status === "queued" && "map-card--queued")} href={`/maps/${map.slug}`}>
      <div className="map-card__topline">
        <span>{String(map.siteCount).padStart(2, "0")} sites</span>
        <span>{map.status === "live" ? "Observer live" : "Queued"}</span>
      </div>
      <div className="map-card__media" aria-hidden="true">
        <Image alt="" className="map-card__image" fill sizes="(max-width: 860px) 100vw, 30vw" src={map.listViewIcon} />
        <div className="map-card__media-grid" />
        <div className="map-card__media-overlay" />
      </div>
      <div className="map-card__body">
        <h3>{map.name}</h3>
        <p>{map.tagline}</p>
      </div>
      <div className="map-card__tags">
        {map.identity.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <p className="map-card__observer">{map.observerAngle}</p>
    </Link>
  );
}
