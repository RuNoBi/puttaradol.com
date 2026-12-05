import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications, education, experience } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader label="02 — Experience" title="Where I've worked." />

      <Reveal stagger={0.12}>
        <ExperienceList roles={experience} />
      </Reveal>

      <Reveal className="mt-20 grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-12">
        <div data-reveal className="col-span-12 flex flex-col gap-5 md:col-span-6">
          <h3 className="text-label tracking-[0.22em] text-muted uppercase">Education</h3>
          <div tabIndex={0} className="edu-card group focus-visible:outline-none relative overflow-hidden rounded-[1.5rem] border border-line bg-surface/70 p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4 text-sm text-muted">
              <span>{education.degree}</span>
              <span className="tnum shrink-0">{education.period}</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5 md:flex-nowrap md:gap-6">
              <span className="edu-seal relative shrink-0">
                <Image
                  src={education.logo}
                  alt="Chulalongkorn University seal"
                  width={160}
                  height={243}
                  className="relative h-16 w-auto md:h-20"
                />
              </span>
              <span className="min-w-0 flex-1">
                <p className="text-3xl leading-tight font-light tracking-[-0.035em]">{education.school}</p>
                <p className="mt-1 text-muted">{education.field}</p>
              </span>
              {/* Grade: revealed on hover / focus (always shown on touch screens). */}
              <span className="edu-grade flex shrink-0 basis-full items-baseline gap-3 border-t border-line pt-4 md:basis-auto md:flex-col md:items-end md:gap-0 md:border-0 md:pt-0 md:text-right" aria-label={`GPAX ${education.gpax}`}>
                <span className="text-label tracking-[0.22em] text-muted uppercase">GPAX</span>
                <span className="edu-grade-value tnum text-4xl leading-none font-light tracking-[-0.04em] md:text-5xl">
                  {education.gpax.split("").map((ch, k) => (
                    <span key={k} style={{ "--i": k } as React.CSSProperties}>
                      {ch}
                    </span>
                  ))}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div data-reveal className="col-span-12 flex flex-col gap-5 md:col-span-6">
          <h3 className="text-label tracking-[0.22em] text-muted uppercase">Certificates</h3>
          <ul className="border-t border-line">
            {certifications.map((c) => (
              <li
                key={c.name}
                tabIndex={0}
                className="cert group relative grid cursor-default grid-cols-[1fr_auto] gap-4 border-b border-line py-5 focus-visible:outline-none"
              >
                <div>
                  <p className="font-medium transition-colors duration-300 group-hover:text-accent group-focus:text-accent">
                    {c.name}
                  </p>
                  <p className="flex items-center gap-2 text-sm text-muted">
                    {c.issuer}
                    <span className="text-label tracking-[0.18em] uppercase opacity-70 pointer-coarse:hidden">· Hover to view</span>
                    <span className="hidden text-label tracking-[0.18em] uppercase opacity-70 pointer-coarse:inline">· Tap to view</span>
                  </p>
                </div>
                <span className="tnum text-sm text-muted">{c.date}</span>
                {/* Preview card: rises out of the row on hover / focus. */}
                <span aria-hidden className="cert-preview pointer-events-none absolute right-0 bottom-full z-30 mb-3 w-[min(26rem,85vw)]">
                  <Image
                    src={c.image}
                    alt=""
                    width={c.width}
                    height={c.height}
                    sizes="26rem"
                    className="block h-auto w-full rounded-xl"
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
