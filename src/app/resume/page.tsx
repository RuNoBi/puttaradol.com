import type { Metadata } from "next";
import { PrintButton } from "@/app/resume/PrintButton";
import { awards, certifications, education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { getProject, type Project } from "@/content/projects";
import { categories, stack } from "@/content/stack";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.fullName} — ${profile.role}.`,
  alternates: { canonical: "/resume" },
};

/** Real company work first, then the flagship personal project. */
const resumeProjects = ["ube-elt-platform", "tickstream", "city-issue-breach-predictor", "retail-etl-databricks"]
  .map(getProject)
  .filter((p): p is Project => Boolean(p));

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
const tel = `tel:+66${profile.links.phone.replace(/\D/g, "").slice(1)}`;

/**
 * One-page résumé generated from the same content as the site. Print → PDF.
 * Classic single-column layout: one reading order for people and résumé scanners alike.
 */
export default function Resume() {
  return (
    <div className="resume mx-auto max-w-[1600px] px-[var(--gutter)] pt-28 pb-20 md:pt-36">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-label uppercase text-muted">Résumé — always in sync with this site</p>
        <PrintButton />
      </div>

      <article className="resume-sheet mx-auto max-w-[860px] rounded-3xl border border-line bg-surface/80 p-8 text-[0.95rem] leading-snug md:p-14">
        <header className="text-center">
          <h1 className="resume-serif text-[2.6rem] leading-none">{profile.fullName}</h1>
          <p className="mt-2">
            {profile.availability.open
              ? `Seeking a ${profile.availability.label}, ${profile.availability.period}`
              : profile.role}
          </p>
          <p className="mt-1">
            {profile.location.replace(", TH", ", Thailand")}
            <span className="print-only">
              {" · Tel: "}
              <a href={tel}>{profile.links.phone}</a>
            </span>
            {profile.links.email && (
              <>
                {" · E-mail: "}
                <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
              </>
            )}
          </p>
          <p className="mt-1">
            <a href={profile.siteUrl}>{bare(profile.siteUrl)}</a>
            {" · "}
            <a href={profile.links.linkedin}>{bare(profile.links.linkedin)}</a>
            {" · "}
            <a href={profile.links.github}>{bare(profile.links.github)}</a>
          </p>
        </header>

        <Section title="Skills">
          <ul className="flex flex-col gap-0.5">
            {categories.map((c) => (
              <li key={c}>
                <span className="font-bold">{c}:</span>{" "}
                {stack
                  .filter((s) => s.category === c && !s.learning)
                  .map((s) => s.resumeName ?? s.name)
                  .join(", ")}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <div className="flex flex-col gap-3">
            {experience.map((r) => (
              <div key={r.company} className="resume-entry">
                <EntryHead left={`${r.title} — ${r.company}`} right={r.period} />
                <p className="text-muted">
                  {r.location} · {r.type}
                </p>
                <Bullets items={r.points} />
              </div>
            ))}
          </div>
        </Section>

        <Section title="Projects">
          <div className="flex flex-col gap-3">
            {resumeProjects.map((p) => (
              <div key={p.slug} className="resume-entry">
                <EntryHead
                  left={p.title}
                  right={
                    <>
                      {p.context}
                      {p.live && (
                        <>
                          {" · "}
                          <a href={p.live.url}>{bare(p.live.url)}</a>
                        </>
                      )}
                    </>
                  }
                />
                {p.resumePoints ? <Bullets items={p.resumePoints} /> : <p>{p.short}</p>}
                <p className="text-muted">Tech: {p.stack.join(", ")}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Competitions">
          {awards.map((a) => (
            <div key={a.name} className="resume-entry">
              <EntryHead left={a.name} right={a.date} />
              <p>{a.project}</p>
              <Bullets items={a.points} />
            </div>
          ))}
        </Section>

        <Section title="Certifications">
          <ul className="flex flex-col gap-0.5">
            {certifications.map((c) => (
              <li key={c.name}>
                <EntryHead left={`${c.name} — ${c.issuer}`} right={c.date} weight="font-normal" />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          <EntryHead left={education.school} right={education.period} />
          <p>
            {education.degree}, {education.field} · GPAX {education.gpax}
          </p>
        </Section>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="resume-serif resume-h2 mb-1.5 border-b-[1.5px] border-current pb-0.5 text-[1.45rem] leading-tight uppercase">{title}</h2>
      {children}
    </section>
  );
}

function EntryHead({
  left,
  right,
  weight = "font-bold",
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  weight?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className={weight}>{left}</h3>
      <span className="tnum">{right}</span>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="resume-bullets mt-0.5 flex flex-col gap-0.5">
      {items.map((pt) => (
        <li key={pt}>{pt}</li>
      ))}
    </ul>
  );
}
