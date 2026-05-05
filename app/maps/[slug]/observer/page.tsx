import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PreviewObserverStage } from "@/components/map/preview-observer-stage";
import { ObserverStage } from "@/components/observer/observer-stage";
import { PageShell } from "@/components/layout/page-shell";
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
    return { title: "Observer not found" };
  }

  const map = getMapSummary(slug);
  return {
    title: `${map.name} Observer | Valorant Map Observer`,
    description: map.observerAngle,
  };
}

export default async function ObserverPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isMapSlug(slug)) {
    notFound();
  }

  const detail = getMapDetail(slug);
  const summary = getMapSummary(slug);
  const preview = getMapPreview(slug);

  return (
    <PageShell wide>
      <Reveal>
          <section className="page-header-block page-header-block--observer">
            <span className="eyebrow">Interactive observer</span>
            <h1 className="page-title">{summary.name}</h1>
            <p className="page-copy">Routes, callouts, chokes, and rotations rendered as one tactical desk.</p>
          </section>
        </Reveal>

      <PageShell>
        <MapSubnav slug={slug} />
      </PageShell>

      {isImplementedMap(slug) && detail ? (
        <>
          <ObserverStage map={detail} />
          <PageShell>
            <Reveal>
              <section className="content-section">
                <div className="content-grid-2">
                  <article className="overview-panel">
                    <span className="overview-panel__label">Route priorities</span>
                    <ul className="list-block">
                      {detail.routes.map((route) => (
                        <li key={route.id}>
                          <strong>{route.title}</strong>
                          <span>{route.emphasis}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article className="overview-panel">
                    <span className="overview-panel__label">Rotation logic</span>
                    <ul className="list-block">
                      {detail.rotations.map((route) => (
                        <li key={route.id}>
                          <strong>{route.title}</strong>
                          <span>{route.note}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </section>
            </Reveal>
          </PageShell>
        </>
      ) : (
        <PageShell>
          {preview ? (
            <>
              <Reveal>
                <PreviewObserverStage map={summary} preview={preview} />
              </Reveal>

              <Reveal>
                <section className="content-section">
                  <div className="content-grid-2">
                    {preview.observerFocus.map((item) => (
                      <article className="overview-panel" key={item.title}>
                        <span className="overview-panel__label">{item.title}</span>
                        <h2>{item.body}</h2>
                        <ul className="list-block list-block--tight">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>
              </Reveal>
            </>
          ) : null}

          <Reveal>
            <section className="placeholder-panel">
              <span className="eyebrow">Next live build</span>
              <h2>The fully interactive route layer for {summary.name} lands next.</h2>
              <p>This preview is here now so the queued maps still feel useful instead of empty.</p>
              <Link className="button button--primary" href="/maps/bind/observer">
                View a live observer
              </Link>
            </section>
          </Reveal>
        </PageShell>
      )}
    </PageShell>
  );
}
