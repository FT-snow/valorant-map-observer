import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { MapStoryScroll } from "@/components/map/map-story-scroll";
import { MapSubnav } from "@/components/map/map-subnav";
import { Reveal } from "@/components/motion/reveal";
import { getMapDetail, getMapPreview, getMapSummary, isImplementedMap, isMapSlug, rankedMapSlugs } from "@/lib/maps";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return rankedMapSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isMapSlug(slug)) {
    return { title: "Map not found" };
  }

  const map = getMapSummary(slug);
  return {
    title: `${map.name} Overview | Valorant Map Observer`,
    description: map.description,
  };
}

export default async function MapOverviewPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isMapSlug(slug)) {
    notFound();
  }

  const summary = getMapSummary(slug);
  const detail = getMapDetail(slug);
  const preview = getMapPreview(slug);
  const live = isImplementedMap(slug);

  return (
    <PageShell>
      <Reveal>
        <section className="page-header-block">
          <span className="eyebrow">Map overview</span>
          <h1 className="page-title">{summary.name}</h1>
          <p className="page-copy">{summary.description}</p>
          <div className="tag-row">
            {summary.identity.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="page-hero-media">
            <Image alt={`${summary.name} splash art`} fill priority sizes="(max-width: 860px) 100vw, 80vw" src={summary.splash} />
          </div>
        </section>
      </Reveal>

      <MapSubnav slug={slug} />

      {live && detail ? (
        <>
          <MapStoryScroll map={detail} />

          <Reveal>
            <section className="content-section">
              <div className="overview-grid">
                <article className="overview-card overview-card--headline">
                  <span>Control thesis</span>
                  <h2>{detail.controlThesis}</h2>
                  <p>{detail.metaLine}</p>
                </article>

                {detail.sites.map((site) => (
                  <article className="overview-card" key={site.id}>
                    <span>Site {site.name}</span>
                    <h3>{site.pressure}</h3>
                    <p>{site.note}</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="content-section">
              <div className="content-grid-2">
                <article className="overview-panel">
                  <span className="overview-panel__label">Callout priorities</span>
                  <ul className="list-block">
                    {detail.callouts.map((callout) => (
                      <li key={callout.id}>
                        <strong>{callout.name}</strong>
                        <span>{callout.note}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="overview-panel">
                  <span className="overview-panel__label">Observer beats</span>
                  <ul className="list-block">
                    {detail.observerBeats.map((beat) => (
                      <li key={beat.phase}>
                        <strong>{beat.phase}</strong>
                        <span>{beat.focus}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </section>
          </Reveal>
        </>
      ) : (
        <>
          {preview ? (
            <>
              <Reveal>
                <section className="content-section">
                  <div className="overview-grid overview-grid--preview">
                    <article className="overview-card overview-card--headline">
                      <span>Archive preview</span>
                      <h2>{preview.thesis}</h2>
                      <p>This map is already in the rotation archive with real art and tactical notes, even before the full live observer pass.</p>
                    </article>

                    {preview.observerFocus.map((item) => (
                      <article className="overview-card" key={item.title}>
                        <span>{item.title}</span>
                        <h3>{item.body}</h3>
                        <p>{item.bullets[0]}</p>
                      </article>
                    ))}
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section className="content-section">
                  <div className="content-grid-2">
                    <article className="overview-panel">
                      <span className="overview-panel__label">Queued strategy reads</span>
                      <ul className="list-block">
                        {preview.strategyPreview.map((item) => (
                          <li key={item.title}>
                            <strong>{item.title}</strong>
                            <span>{item.body}</span>
                          </li>
                        ))}
                      </ul>
                    </article>

                    <article className="overview-panel">
                      <span className="overview-panel__label">Queued comp shell</span>
                      <ul className="list-block">
                        {preview.agentPreview.map((item) => (
                          <li key={item.role}>
                            <strong>{item.role}</strong>
                            <span>{item.agents.join(" / ")} - {item.note}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </section>
              </Reveal>
            </>
          ) : null}

          <Reveal>
            <section className="placeholder-panel">
              <span className="eyebrow">Next live build</span>
              <h2>The full interactive layer for {summary.name} is staged next.</h2>
              <p>
                The archive preview is live now. The next pass adds a full observer route map, richer site states,
                and the same detail level already live on Haven and Bind.
              </p>
              <Link className="button button--primary" href="/maps/haven">
                View a live map instead
              </Link>
            </section>
          </Reveal>
        </>
      )}
    </PageShell>
  );
}
