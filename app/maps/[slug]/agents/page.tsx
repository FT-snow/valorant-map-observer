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
    return { title: "Agents not found" };
  }

  return {
    title: `${getMapSummary(slug).name} Agents | Valorant Map Observer`,
  };
}

export default async function AgentsPage({ params }: PageProps) {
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
          <span className="eyebrow">Agent preference</span>
          <h1 className="page-title">{summary.name} compositions and role priorities.</h1>
          <p className="page-copy">Built around VCT-style map function: which role solves the lane problem, the retake shape, and the default pressure.</p>
        </section>
      </Reveal>

      <MapSubnav slug={slug} />

      {isImplementedMap(slug) && detail ? (
        <>
          <Reveal>
            <section className="content-section">
              <div className="content-grid-2">
                {detail.agentRecommendations.map((recommendation) => (
                  <article className="overview-panel" key={recommendation.role}>
                    <span className="overview-panel__label">{recommendation.role}</span>
                    <h2>{recommendation.preferred.join(" / ")}</h2>
                    <p>{recommendation.note}</p>
                    <div className="tag-row">
                      {recommendation.alternates.map((agent) => (
                        <span className="tag" key={agent}>
                          {agent}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="content-section">
              <div className="composition-grid">
                {detail.compositions.map((composition) => (
                  <article className="composition-card" key={composition.name}>
                    <span>{composition.name}</span>
                    <h3>{composition.agents.join(" / ")}</h3>
                    <p>{composition.why}</p>
                    <small>{composition.watch}</small>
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
              <section className="content-section">
                <div className="content-grid-2">
                  {preview.agentPreview.map((item) => (
                    <article className="overview-panel" key={item.role}>
                      <span className="overview-panel__label">{item.role}</span>
                      <h2>{item.agents.join(" / ")}</h2>
                      <p>{item.note}</p>
                    </article>
                  ))}
                </div>
              </section>
            </Reveal>
          ) : null}

          <Reveal>
            <section className="placeholder-panel">
              <span className="eyebrow">Queued agents page</span>
              <h2>{summary.name} now has archetype notes even before the full live table lands.</h2>
              <p>Use Haven or Bind to see the finished role-fit shell while the next ranked maps move through the same system.</p>
              <Link className="button button--primary" href="/maps/haven/agents">
                Open a live agents page
              </Link>
            </section>
          </Reveal>
        </>
      )}
    </PageShell>
  );
}
