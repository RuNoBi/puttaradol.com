import { cacheLife } from "next/cache";

/** Written by Tickstream's daily batch (GitHub Actions) after every run, pass or fail. */
export type PipelineStatus = {
  updated_at: string;
  outcome: string;
  run_url: string;
  models?: number;
  models_ok?: number;
  tests?: number;
  tests_passed?: number;
  build_seconds?: number;
  candle_rows?: number;
  data_as_of?: string | null;
  /** Computed when fetched: the last run passed and is under 36 hours old. */
  healthy?: boolean;
};

const STATUS_URL = "https://raw.githubusercontent.com/RuNoBi/tickstream/main/docs/status.json";

/** Cached for an hour, so the page stays static and the badge follows the daily run. */
export async function getPipelineStatus(): Promise<PipelineStatus | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(STATUS_URL);
    if (!res.ok) return null;
    const s = (await res.json()) as PipelineStatus;
    if (typeof s.updated_at !== "string" || typeof s.outcome !== "string") return null;
    // Decided here, inside the cache scope, so rendering never reads the clock.
    const ageHours = (Date.now() - new Date(s.updated_at).getTime()) / 3_600_000;
    return { ...s, healthy: s.outcome === "success" && ageHours < 36 };
  } catch {
    return null;
  }
}
