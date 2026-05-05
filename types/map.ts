export type MapSlug =
  | "bind"
  | "breeze"
  | "fracture"
  | "haven"
  | "lotus"
  | "pearl"
  | "split";

export type Side = "attack" | "defense";
export type MapStatus = "live" | "queued";
export type LayerId = "zones" | "callouts" | "routes" | "chokes" | "rotations";

export type Point = {
  x: number;
  y: number;
};

export type MapSummary = {
  slug: MapSlug;
  name: string;
  status: MapStatus;
  siteCount: number;
  tagline: string;
  description: string;
  identity: string[];
  observerAngle: string;
  displayIcon: string;
  listViewIcon: string;
  splash: string;
};

export type MapZone = {
  id: string;
  label: string;
  type: "site" | "lane" | "spawn" | "connector" | "control";
  points: Point[];
  labelPosition: Point;
  note: string;
  tacticalValue: string;
  sides: Side[];
};

export type MapMarker = {
  id: string;
  name: string;
  point: Point;
  note: string;
};

export type RoutePath = {
  id: string;
  title: string;
  side: Side;
  site: string;
  emphasis: string;
  note: string;
  points: Point[];
};

export type SiteProfile = {
  id: string;
  name: string;
  pressure: string;
  attackPriority: string;
  defensePriority: string;
  note: string;
};

export type AgentRecommendation = {
  role: string;
  preferred: string[];
  alternates: string[];
  note: string;
};

export type CompositionShell = {
  name: string;
  agents: string[];
  why: string;
  watch: string;
};

export type StrategyBlock = {
  title: string;
  summary: string;
  bullets: string[];
};

export type PreviewCluster = {
  title: string;
  body: string;
  bullets: string[];
};

export type PreviewArchetype = {
  role: string;
  agents: string[];
  note: string;
};

export type MapPreview = {
  slug: MapSlug;
  thesis: string;
  observerFocus: PreviewCluster[];
  strategyPreview: PreviewCluster[];
  agentPreview: PreviewArchetype[];
  observerMarkers: MapMarker[];
};

export type ObserverBeat = {
  phase: string;
  focus: string;
  bullets: string[];
};

export type MapDetail = MapSummary & {
  metaLine: string;
  controlThesis: string;
  viewBox: [number, number, number, number];
  zones: MapZone[];
  callouts: MapMarker[];
  chokes: MapMarker[];
  routes: RoutePath[];
  rotations: RoutePath[];
  sites: SiteProfile[];
  observerBeats: ObserverBeat[];
  agentRecommendations: AgentRecommendation[];
  compositions: CompositionShell[];
  strategy: StrategyBlock[];
};
