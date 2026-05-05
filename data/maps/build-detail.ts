import { mapPreviews } from "@/data/maps/previews";
import { rankedPool } from "@/data/maps/ranked-pool";
import type {
  CompositionShell,
  MapDetail,
  MapMarker,
  MapSlug,
  RoutePath,
  SiteProfile,
} from "@/types/map";

type BuildDetailInput = {
  slug: MapSlug;
  metaLine: string;
  controlThesis: string;
  sites: SiteProfile[];
  callouts: MapMarker[];
  chokes: MapMarker[];
  routes: RoutePath[];
  rotations: RoutePath[];
  compositions: CompositionShell[];
};

export function buildDetail(input: BuildDetailInput): MapDetail {
  const summary = rankedPool.find((map) => map.slug === input.slug);
  const preview = mapPreviews[input.slug];

  if (!summary || !preview) {
    throw new Error(`Missing summary or preview for ${input.slug}`);
  }

  return {
    ...summary,
    metaLine: input.metaLine,
    controlThesis: input.controlThesis,
    viewBox: [0, 0, 100, 100],
    zones: [],
    callouts: input.callouts,
    chokes: input.chokes,
    routes: input.routes,
    rotations: input.rotations,
    sites: input.sites,
    observerBeats: preview.observerFocus.map((focus, index) => ({
      phase: `Focus 0${index + 1}`,
      focus: focus.body,
      bullets: focus.bullets,
    })),
    agentRecommendations: preview.agentPreview.map((item) => ({
      role: item.role,
      preferred: item.agents,
      alternates: [],
      note: item.note,
    })),
    compositions: input.compositions,
    strategy: preview.strategyPreview.map((item) => ({
      title: item.title,
      summary: item.body,
      bullets: item.bullets,
    })),
  };
}
