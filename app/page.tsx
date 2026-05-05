import Link from "next/link";
import { HeroScene } from "@/components/home/hero-scene";
import { TacticalScroll } from "@/components/home/tactical-scroll";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeader } from "@/components/layout/section-header";
import { MapCard } from "@/components/map/map-card";
import { Reveal } from "@/components/motion/reveal";
import { getFeaturedMaps, rankedMaps } from "@/lib/maps";

const featuredMaps = getFeaturedMaps();

const observerMethod = [
  {
    title: "Actual map imagery",
    body: "Ranked pool cards now use proper Valorant map art, so the archive feels closer to the game before you ever open a route layer.",
  },
  {
    title: "Visible motion",
    body: "Pinned ScrollTrigger sections now carry tactical progression on the page instead of hiding motion in small fades alone.",
  },
  {
    title: "Tactical UI",
    body: "The interface now leans darker, sharper, and more like a prep desk than the calmer editorial shell from the last project.",
  },
];

export default function HomePage() {
  return (
    <>
      <PageShell wide>
        <HeroScene featuredMaps={featuredMaps} />
      </PageShell>

      <PageShell wide>
        <TacticalScroll />
      </PageShell>

      <PageShell>
        <Reveal>
          <section className="content-section">
            <SectionHeader
              label="Current rotation"
              title="The archive now opens with the actual ranked maps instead of placeholder geometry."
              body="Haven and Bind stay fully live first, but every map card now reflects real Valorant map art so the pool feels grounded in the game immediately."
            />
            <div className="map-grid map-grid--archive">
              {rankedMaps.map((map) => (
                <MapCard key={map.slug} map={map} />
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="content-section content-section--split">
            <SectionHeader
              label="What changed"
              title="The UI now aims at tactical-broadcast energy instead of repeating the last project’s monochrome shell."
              body="Stronger contrast, real map presence, and larger motion moments make the experience feel closer to Valorant preparation and less like a reused minimal demo."
            />
            <div className="method-grid">
              {observerMethod.map((item) => (
                <article className="method-card" key={item.title}>
                  <span>{item.title}</span>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="content-section content-section--launch">
            <SectionHeader
              label="Launch maps"
              title="Haven gives the macro. Bind gives the pivot. Both now sit inside a more game-faithful shell."
              body="These two maps lead the first release because they show the observer system at its strongest: count pressure on Haven, teleporter pressure on Bind."
            />
            <div className="launch-grid">
              <article className="launch-card">
                <span>01 / Haven</span>
                <h3>Three-site pressure, defender-count stress, and layered late-round punish windows.</h3>
                <p>Track Window, Garage, and the outer lanes on top of a real Haven silhouette instead of a generic schematic.</p>
                <div className="launch-card__actions">
                  <Link className="button button--primary" href="/maps/haven/observer">
                    Open observer
                  </Link>
                  <Link className="button" href="/maps/haven/strategy">
                    Read strategy
                  </Link>
                </div>
              </article>

              <article className="launch-card launch-card--dark">
                <span>02 / Bind</span>
                <h3>No mid, teleporter pivots, and fake pressure that visibly redraws the round.</h3>
                <p>Read Showers, Hookah, Garden, and the teleporter exits in a darker, more broadcast-like observer canvas.</p>
                <div className="launch-card__actions">
                  <Link className="button button--inverse" href="/maps/bind/observer">
                    Open observer
                  </Link>
                  <Link className="button button--inverse-outline" href="/maps/bind/agents">
                    Open agents
                  </Link>
                </div>
              </article>
            </div>
          </section>
        </Reveal>
      </PageShell>
    </>
  );
}
