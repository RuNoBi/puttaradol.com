import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";
import { InlineCode } from "@/components/ui/InlineCode";
import { profile } from "@/content/profile";
import { getProject } from "@/content/projects";
import { articles, getArticle, type Block } from "@/content/writing";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.dek,
    alternates: { canonical: `/writing/${a.slug}` },
    openGraph: { title: a.title, description: a.dek, type: "article", publishedTime: a.date },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page({ params }: PageProps<"/writing/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ArticlePage params={params} />
    </Suspense>
  );
}

function Body({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-16 mb-2 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight font-light tracking-[-0.03em]">{block.text}</h2>;
    case "p":
      return (
        <p className="text-[1.075rem] leading-[1.8] text-text/85">
          <InlineCode text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-3 text-[1.075rem] leading-[1.7] text-text/85">
          {block.items.map((it) => (
            <li key={it} className="flex gap-4">
              <span className="mt-[0.85em] h-px w-4 shrink-0 bg-accent" />
              <span>
                <InlineCode text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre className="-mx-[var(--gutter)] overflow-x-auto border-y border-line bg-[#101316] px-[var(--gutter)] py-6 text-[0.85rem] leading-relaxed sm:mx-0 sm:rounded-2xl sm:border sm:px-6">
          <code className="font-mono text-text/85">{block.text}</code>
        </pre>
      );
    case "stats":
      return (
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {block.items.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 bg-bg p-5">
              <span className="tnum text-2xl font-light tracking-[-0.03em] text-accent">{s.value}</span>
              <span className="text-sm text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      );
    case "note":
      return (
        <p className="border-l border-accent pl-6 text-xl leading-relaxed font-light tracking-[-0.01em]">
          <InlineCode text={block.text} />
        </p>
      );
  }
}

async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const project = a.project ? getProject(a.project) : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: a.title,
    description: a.dek,
    datePublished: a.date,
    author: { "@type": "Person", name: profile.fullName, url: profile.siteUrl },
    url: `${profile.siteUrl}/writing/${a.slug}`,
  };

  return (
    <article className="mx-auto max-w-[1600px] px-[var(--gutter)] pt-28 pb-24 md:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/writing" className="group mb-14 inline-flex items-center gap-2 text-sm text-muted hover:text-text">
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
        Writing
      </Link>
      <div className="mx-auto max-w-[44rem]">
        <p className="mb-6 text-label tracking-[0.22em] uppercase text-muted">
          {fmt(a.date)} · {a.readMinutes} min read
        </p>
        <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] font-light tracking-[-0.05em]">{a.title}</h1>
        <p className="mt-8 text-[clamp(1.15rem,1.8vw,1.4rem)] leading-snug text-muted">{a.dek}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {a.tags.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-12">
          {a.blocks.map((b, i) => (
            <Body key={i} block={b} />
          ))}
        </div>

        {project && (
          <div className="mt-20 flex flex-col gap-5 rounded-[1.5rem] border border-line p-6 md:p-8">
            <span className="text-label tracking-[0.22em] uppercase text-muted">From the project</span>
            <span className="text-2xl font-light tracking-[-0.03em]">{project.title}</span>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/work/${project.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-text/25 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:bg-accent hover:text-bg"
              >
                Read the case study
                <ArrowUpRight className="size-3.5" />
              </Link>
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  Source on GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
