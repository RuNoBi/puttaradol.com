import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { articles } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Write-ups on data engineering decisions, from the projects on this site.",
  alternates: { canonical: "/writing" },
};

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Writing() {
  return (
    <section className="mx-auto min-h-[80dvh] max-w-[1600px] px-[var(--gutter)] pt-32 pb-24 md:pt-40">
      <p className="mb-6 text-label tracking-[0.22em] uppercase text-muted">Writing</p>
      <h1 className="max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] font-light tracking-[-0.05em]">
        Notes from the build
      </h1>
      <ul className="mt-16 border-t border-line md:mt-24">
        {articles.map((a) => (
          <li key={a.slug} className="border-b border-line">
            <Link href={`/writing/${a.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:gap-6">
              <span className="text-sm text-muted md:col-span-3">
                {fmt(a.date)} · {a.readMinutes} min read
              </span>
              <span className="flex flex-col gap-3 md:col-span-8">
                <span className="text-[clamp(1.6rem,3vw,2.5rem)] leading-tight font-light tracking-[-0.03em] transition-colors duration-500 group-hover:text-accent">
                  {a.title}
                </span>
                <span className="max-w-[60ch] leading-relaxed text-muted">{a.dek}</span>
              </span>
              <span className="hidden justify-end md:col-span-1 md:flex">
                <ArrowUpRight className="size-5 text-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
