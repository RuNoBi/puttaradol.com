import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ArrowLeft, ArrowUpRight, GitHub } from "@/components/ui/icons";
import { ToolTag } from "@/components/ui/ToolIcon";
import { ProjectStory } from "@/components/story/ProjectStory";
import { getProject, projects } from "@/content/projects";
import { stories } from "@/content/stories";
import { PipelineStatus } from "@/components/ui/PipelineStatus";
import { getPipelineStatus } from "@/lib/pipeline-status";

// Unknown slugs fall through to notFound() below (dynamicParams isn't
// available with cacheComponents).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.overview,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.short, type: "article" },
  };
}

export default function Page({ params }: PageProps<"/work/[slug]">) {
  // Params are read inside Suspense so client navigations stay instant.
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const status = p.live ? await getPipelineStatus() : null;

  return (
    <article className="mx-auto max-w-[1600px] pt-28 md:pt-36">
      <div className="px-[var(--gutter)]">
      {/* Header */}
      <Link href="/#work" className="group mb-14 inline-flex items-center gap-2 text-sm text-muted hover:text-text">
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
        All work
      </Link>

      <div className="mb-6 flex items-center gap-3 text-label tracking-[0.22em] uppercase text-muted">
        <span className="tnum text-accent">Case 0{index + 1}</span>
        <span>{p.kind}</span>
      </div>
      <SplitHeading
        as="h1"
        immediate
        delay={0.1}
        className="max-w-[16ch] text-[clamp(2.75rem,7.5vw,7rem)] leading-[0.92] font-light tracking-[-0.05em]"
      >
        {p.title}
      </SplitHeading>
      <p className="mt-8 max-w-[44ch] text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug text-muted">{p.short}</p>
      {p.live && (
        <a
          href={p.live.url}
          target="_blank"
          rel="noreferrer"
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-accent/50 py-3 pr-3 pl-5 text-sm text-text transition-colors duration-500 hover:bg-accent hover:text-bg"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent group-hover:bg-bg" />
          </span>
          {p.live.label}
          <span className="flex size-7 items-center justify-center rounded-full bg-text/10">
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </a>
      )}
      {p.live && status && (
        <div className="mt-5">
          <PipelineStatus status={status} />
        </div>
      )}

      {/* Meta */}
      <Reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {[
          ["Role", p.role],
          ["Context", p.context],
          ["Period", p.period],
          ["Key result", `${p.metric.value} ${p.metric.label}`],
        ].map(([k, v]) => (
          <div key={k} data-reveal className="flex flex-col gap-2 bg-bg p-5">
            <span className="text-label tracking-[0.22em] uppercase text-muted">{k}</span>
            <span className="text-[0.95rem]">{v}</span>
          </div>
        ))}
      </Reveal>

      {p.video && (
        <figure className="mt-16 md:mt-24">
          <video
            className="aspect-[16/10] w-full rounded-[1.5rem] border border-line bg-[#0f1214] object-cover"
            src={p.video.src}
            poster={p.video.poster}
            controls
            muted
            playsInline
            preload="none"
          >
            <a href={p.video.src}>Download the walkthrough video</a>
          </video>
          <figcaption className="mt-4 max-w-[70ch] text-sm text-muted">{p.video.caption}</figcaption>
        </figure>
      )}

    </div>

      {/* The story, slide by slide */}
      <div className="mt-24 md:mt-32">
        <ProjectStory slides={stories[p.slug].slides} />
      </div>

      <div className="px-[var(--gutter)]">
      {/* What I built */}
      <section className="mt-16 grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-8 md:mt-40">
        <h2 className="col-span-12 text-label tracking-[0.22em] uppercase text-muted md:col-span-3">What I built</h2>
        <Reveal as="ol" className="col-span-12 border-t border-line md:col-span-9">
          {p.built.map((b, i) => (
            <li key={b} data-reveal className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6 md:text-lg">
              <span className="tnum text-sm text-muted md:text-base">0{i + 1}</span>
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </Reveal>
      </section>

      {/* Key decisions */}
      {p.decisions && (
        <section className="mt-28 grid grid-cols-12 gap-x-4 gap-y-8 md:mt-40 md:gap-x-6">
          <div className="col-span-12 flex flex-col gap-3 md:col-span-3">
            <h2 className="text-label tracking-[0.22em] uppercase text-muted">Key decisions</h2>
            <p className="max-w-[24ch] text-sm text-muted">The trade-offs, each written up as a decision record.</p>
          </div>
          <Reveal as="ol" className="col-span-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:col-span-9 lg:grid-cols-2">
            {p.decisions.map((d, i) => (
              <li key={d.title} data-reveal className="flex flex-col gap-4 bg-bg p-6 md:p-8">
                <span className="tnum text-label tracking-[0.22em] text-accent uppercase">Decision 0{i + 1}</span>
                <h3 className="text-xl leading-snug font-light tracking-[-0.02em] md:text-2xl">{d.title}</h3>
                <p className="leading-relaxed">{d.chose}</p>
                <p className="text-sm leading-relaxed text-muted">
                  <span className="text-text/70">Instead of: </span>
                  {d.over}
                </p>
                {d.url && (
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-auto inline-flex w-fit items-center gap-2 pt-2 text-sm text-muted transition-colors hover:text-accent"
                  >
                    Read the decision record
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </li>
            ))}
          </Reveal>
        </section>
      )}

      {/* Engineering practices */}
      {p.practices && (
        <section className="mt-28 grid grid-cols-12 gap-x-4 gap-y-8 md:mt-40 md:gap-x-6">
          <div className="col-span-12 flex flex-col gap-3 md:col-span-3">
            <h2 className="text-label tracking-[0.22em] uppercase text-muted">Built to last</h2>
            <p className="max-w-[24ch] text-sm text-muted">How the platform is run, deployed and handed over.</p>
          </div>
          <Reveal as="ul" className="col-span-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 md:col-span-9">
            {p.practices.map((x) => (
              <li key={x} data-reveal className="flex gap-4 bg-bg p-6 leading-relaxed">
                <span className="mt-2.5 h-px w-5 shrink-0 bg-accent" />
                <span>{x}</span>
              </li>
            ))}
          </Reveal>
        </section>
      )}

      {/* Stack + links */}
      <section className="mt-28 grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-8 md:mt-40">
        <h2 className="col-span-12 text-label tracking-[0.22em] uppercase text-muted md:col-span-3">Stack</h2>
        <div className="col-span-12 flex flex-col gap-10 md:col-span-9">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <ToolTag key={s} name={s} />
            ))}
          </div>
          {p.repo && (
            <div className="flex flex-col gap-4">
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-fit items-center gap-3 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                <GitHub />
                View repository
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              {p.live && (
                <a
                  href={p.live.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-fit items-center gap-3 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="size-2 rounded-full bg-accent" />
                  {p.live.label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              {p.docs && (
                <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                  {p.docs.map((d) => (
                    <li key={d.url}>
                      <a
                        href={d.url}
                        {...(d.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                      >
                        {d.label}
                        <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {p.repoNote && <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{p.repoNote}</p>}
            </div>
          )}
        </div>
      </section>

      {/* What's next for the project */}
      {p.nextSteps && (
        <section className="mt-28 grid grid-cols-12 gap-x-4 gap-y-8 md:mt-40 md:gap-x-6">
          <h2 className="col-span-12 text-label tracking-[0.22em] uppercase text-muted md:col-span-3">What&apos;s next</h2>
          <Reveal as="ul" className="col-span-12 border-t border-line md:col-span-9">
            {p.nextSteps.map((n) => (
              <li key={n} data-reveal className="flex gap-4 border-b border-line py-5 leading-relaxed">
                <span className="mt-3 h-px w-5 shrink-0 bg-text/40" />
                <span>{n}</span>
              </li>
            ))}
          </Reveal>
        </section>
      )}

      {/* Next */}
      <Link href={`/work/${next.slug}`} className="group mt-32 mb-16 block border-t border-line pt-6 md:mt-48">
        <span className="text-label tracking-[0.22em] uppercase text-muted">Next case</span>
        <span className="mt-6 flex items-end justify-between gap-6">
          <span className="text-[clamp(2.25rem,7vw,6.5rem)] leading-[0.92] font-light tracking-[-0.05em] transition-colors duration-500 group-hover:text-accent">
            {next.title}
          </span>
          <span className="mb-2 flex size-14 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg md:size-20">
            <ArrowUpRight className="size-5 md:size-6" />
          </span>
        </span>
      </Link>
      </div>
    </article>
  );
}
