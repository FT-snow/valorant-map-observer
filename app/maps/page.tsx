import { PageShell } from "@/components/layout/page-shell";
import { SectionHeader } from "@/components/layout/section-header";
import { MapCard } from "@/components/map/map-card";
import { Reveal } from "@/components/motion/reveal";
import { rankedMaps } from "@/lib/maps";

export default function MapsIndexPage() {
  const liveMaps = rankedMaps.filter((map) => map.status === "live");
  const queuedMaps = rankedMaps.filter((map) => map.status === "queued");

  return (
    <PageShell>
      <Reveal>
        <section className="page-header-block">
          <span className="eyebrow">Ranked rotation archive</span>
          <h1 className="page-title">Seven maps in the pool, one observer language across all of them.</h1>
          <p className="page-copy">
            Haven and Bind launch first with full route layers, agent reads, and VCT-style strategic framing.
            The remaining ranked maps stay in view so expansion does not change the browsing model.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="content-section">
          <SectionHeader
            label="Live now"
            title="Polished observer pages"
            body="These maps already include full overview, observer, agent, and strategy sections."
          />
          <div className="map-grid">{liveMaps.map((map) => <MapCard key={map.slug} map={map} />)}</div>
        </section>
      </Reveal>

      <Reveal>
        <section className="content-section">
          <SectionHeader
            label="Queued next"
            title="The rest of the ranked pool"
            body="The archive already knows the rotation. Detailed observers for these maps are staged next inside the same shell."
          />
          <div className="map-grid map-grid--archive">{queuedMaps.map((map) => <MapCard key={map.slug} map={map} />)}</div>
        </section>
      </Reveal>
    </PageShell>
  );
}
