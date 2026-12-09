import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { glance, profile } from "@/content/profile";

/**
 * The 30-second version for recruiters: what I'm looking for, what I've done,
 * what I'm good at and one piece of proof — before any scrolling story.
 */
export function Glance() {
  return (
    <section aria-label="At a glance" className="mx-auto max-w-[1600px] px-[var(--gutter)] py-24 md:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-5">
          <p className="eyebrow">In 30 seconds</p>
          <h2 className="max-w-[22ch] text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.05] font-light tracking-[-0.04em] text-balance">
            A data engineering student with real pipeline work behind him.
          </h2>
        </div>
        <Link
          href="/resume"
          className="group inline-flex items-center gap-3 rounded-full border border-text/25 py-3 pr-3 pl-6 text-sm transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-bg"
        >
          One-page résumé
          <span className="flex size-7 items-center justify-center rounded-full bg-text/10 transition-transform duration-500 ease-lux group-hover:translate-x-1">
            <ArrowRight className="size-3" />
          </span>
        </Link>
      </div>

      <Reveal
        as="dl"
        stagger={0.08}
        className={`grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line ${glance.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}
      >
        {glance.map((g) => (
          <div key={g.label} data-reveal className="flex flex-col gap-4 bg-bg p-6 md:p-7">
            <dt className="text-label tracking-[0.22em] text-muted uppercase">{g.label}</dt>
            <dd className="flex flex-col gap-2">
              <span
                className={`text-[1.35rem] leading-snug font-light tracking-[-0.02em] ${g.accent ? "text-accent" : ""}`}
              >
                {g.value}
              </span>
              <span className="text-sm leading-relaxed text-muted">{g.detail}</span>
            </dd>
          </div>
        ))}
      </Reveal>
      <p className="sr-only">Contact: {profile.links.email}</p>
    </section>
  );
}
