import type { PipelineStatus as Status } from "@/lib/pipeline-status";

const fmtDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const fmtWhen = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Bangkok",
  });

/**
 * One honest line about the live pipeline, from the status file its daily run commits.
 * Healthy only when the last run passed and is under 36 hours old.
 */
export function PipelineStatus({ status, className = "" }: { status: Status | null; className?: string }) {
  if (!status) return null;
  const passed = status.outcome === "success";
  const healthy = Boolean(status.healthy);
  const headline = healthy ? "Pipeline healthy" : passed ? "Last run passed" : "Last run failed";
  const parts = [
    status.tests ? `${status.tests_passed}/${status.tests} dbt tests passed` : null,
    status.data_as_of ? `data to ${fmtDay(status.data_as_of)}` : null,
    `checked ${fmtWhen(status.updated_at)} ICT`,
  ].filter(Boolean);

  return (
    <a
      href={status.run_url || "https://github.com/RuNoBi/tickstream/actions"}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex max-w-full items-start gap-2.5 text-[0.8rem] leading-relaxed text-muted transition-colors hover:text-text ${className}`}
    >
      <span className="relative mt-[0.45em] flex size-1.5 shrink-0">
        <span className={`relative size-1.5 rounded-full ${healthy ? "bg-accent" : passed ? "bg-muted" : "bg-warn"}`} />
      </span>
      <span>
        <span className="text-text">{headline}</span>
        {" · "}
        {parts.join(" · ")}
        <span aria-hidden className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
          ↗
        </span>
      </span>
    </a>
  );
}
