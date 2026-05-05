import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    return { title: "Strategy not found" };
  }

  return {
    title: `${getMapSummary(slug).name} Strategy | Valorant Map Observer`,
  };
}

export default async function StrategyPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isMapSlug(slug)) {
    notFound();
  }

  const detail = getMapDetail(slug);
  const preview = getMapPreview(slug);
  const summary = getMapSummary(slug);

  return (
    <PageShell>
      <Reveal>
        <section className="page-header-block">
          <span className="eyebrow">Strategy shell</span>
          <h1 className="page-title">{summary.name} in VCT terms.</h1>
          <p className="page-copy">Less about individual ladder habits. More about how real rounds breathe: defaults, pivots, site conversion, and retake timing.</p>
        </section>
      </Reveal>

      <MapSubnav slug={slug} />

      {isImplementedMap(slug) && detail ? (
        <>
          <Reveal>
            <section className="strategy-grid">
              {detail.strategy.map((block) => (
                <article className="strategy-card" key={block.title}>
                  <span>{block.title}</span>
                  <p>{block.summary}</p>
                  <ul>
                    {block.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>
          </Reveal>

          <Reveal>
            <section className="content-section">
              <div className="content-grid-2">
                {detail.observerBeats.map((beat) => (
                  <article className="overview-panel" key={beat.phase}>
                    <span className="overview-panel__label">{beat.phase}</span>
                    <h2>{beat.focus}</h2>
                    <ul className="list-block list-block--tight">
                      {beat.bullets.map((bullet) => (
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
      ) : (
        <>
          {preview ? (
            <Reveal>
              <section className="strategy-grid">
                {preview.strategyPreview.map((block) => (
                  <article className="strategy-card" key={block.title}>
                    <span>{block.title}</span>
                    <p>{block.body}</p>
                    <ul>
                      {block.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </section>
            </Reveal>
          ) : null}

          <Reveal>
            <section className="placeholder-panel">
              <span className="eyebrow">Queued strategy page</span>
              <h2>{summary.name} now has a tactical preview while the full round-theory pass is queued.</h2>
              <p>The goal is that even non-live maps still carry useful prep notes instead of an empty placeholder.</p>
              <Link className="button button--primary" href="/maps/bind/strategy">
                Open a live strategy page
              </Link>
            </section>
          </Reveal>
        </>
      )}
    </PageShell>
  );
}
