import { bind } from "@/data/maps/bind";
import { haven } from "@/data/maps/haven";
import { mapPreviews } from "@/data/maps/previews";
import { rankedPool } from "@/data/maps/ranked-pool";
import type { MapDetail, MapPreview, MapSlug, MapSummary } from "@/types/map";

const implementedMaps: Record<string, MapDetail> = {
  bind,
  haven,
};

export const rankedMaps: MapSummary[] = rankedPool;
export const rankedMapSlugs = rankedPool.map((map) => map.slug);

export function isMapSlug(value: string): value is MapSlug {
  return rankedMapSlugs.includes(value as MapSlug);
}

export function getMapSummary(slug: MapSlug): MapSummary {
  return rankedPool.find((map) => map.slug === slug) ?? rankedPool[0];
}

export function getMapDetail(slug: MapSlug): MapDetail | null {
  return implementedMaps[slug] ?? null;
}

export function isImplementedMap(slug: MapSlug): boolean {
  return Boolean(implementedMaps[slug]);
}

export function getFeaturedMaps(): MapSummary[] {
  return rankedPool.filter((map) => map.status === "live");
}

export function getMapPreview(slug: MapSlug): MapPreview | null {
  return mapPreviews[slug] ?? null;
}
