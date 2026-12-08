import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { Level, Visual } from "@/content/stories";

/**
 * Illustrated "slide" visuals. Pure markup: every motion is CSS that plays
 * when an ancestor gets the `is-active` class (see globals.css, "Story").
 * `sv-in` elements fade up in order of their `--i`.
 */
export function StoryVisual({ visual }: { visual: Visual }) {
  return (
    <Frame title={visual.title}>
      <Body visual={visual} />
    </Frame>
  );
}

const i = (n: number, extra?: CSSProperties) => ({ "--i": n, ...extra }) as CSSProperties;

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="sv-frame overflow-hidden rounded-[1.5rem] border border-line bg-surface/85 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] backdrop-blur-sm">
      <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </span>
        <span className="text-[0.72rem] tracking-[0.04em] text-muted">{title}</span>
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </div>
  );
}

const levelClass: Record<Level, string> = {
  High: "border-warn/40 bg-warn/10 text-warn",
  Medium: "border-amber/40 bg-amber/10 text-amber",
  Low: "border-accent/40 bg-accent/10 text-accent",
};

function LevelBadge({ level }: { level: Level }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.7rem] ${levelClass[level]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

function Body({ visual: v }: { visual: Visual }) {
  switch (v.type) {
    case "slow":
      return (
        <div className="flex items-center gap-6 sm:gap-10">
          <ol className="flex flex-1 flex-col gap-2">
            {v.layers.map((l, n) => (
              <li
                key={l}
                className={`sv-in rounded-lg border px-3 py-2.5 text-xs ${n === v.layers.length - 1 ? "border-line bg-bg text-text" : "border-dashed border-line text-muted"}`}
                style={i(n, { marginLeft: `${(v.layers.length - 1 - n) * 5}%` })}
              >
                {l}
              </li>
            ))}
          </ol>
          <div className="sv-in flex shrink-0 flex-col items-center gap-3 text-center" style={i(v.layers.length)}>
            <span aria-hidden className="sv-spin size-14 rounded-full border-2 border-line border-t-warn sm:size-20" />
            <span className="tnum text-2xl font-light tracking-[-0.03em] text-warn sm:text-3xl">{v.wait}</span>
            <span className="text-xs text-muted">{v.note}</span>
          </div>
        </div>
      );

    case "candles":
      return <Candles {...v} />;

    case "stream":
      return <Stream {...v} />;

    case "flow":
      return (
        <div className="flex flex-col gap-5">
          {v.orchestrator && (
            <div
              className="sv-in flex items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent/[0.07] px-4 py-3"
              style={i(0)}
            >
              <span className="text-sm text-accent">{v.orchestrator.name}</span>
              <span className="text-right text-xs text-muted">{v.orchestrator.note}</span>
            </div>
          )}
          <div className="flex flex-col items-stretch sm:flex-row sm:items-center">
            {v.nodes.map((n, k) => (
              <Fragment key={n.name}>
                {k > 0 && (
                  <>
                    <span
                      aria-hidden
                      className="flow-y relative mx-auto h-6 w-px bg-line sm:hidden"
                      style={{ "--d": `${k * 0.35}s` } as CSSProperties}
                    />
                    <span
                      aria-hidden
                      className="flow-x relative hidden h-px min-w-3 flex-[0.3] bg-line sm:block"
                      style={{ "--d": `${k * 0.35}s` } as CSSProperties}
                    />
                  </>
                )}
                <div
                  className="sv-in flex min-w-0 flex-col items-center gap-1 rounded-xl border border-line bg-bg px-3 py-3 text-center sm:flex-1"
                  style={i(k + 1)}
                >
                  <span className="text-[0.82rem] leading-tight break-words">{n.name}</span>
                  {n.note && <span className="text-[0.68rem] text-muted">{n.note}</span>}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      );

    case "converge":
      return (
        <div className="grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,0.9fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,0.8fr)]">
          <ul className="flex flex-col gap-2">
            {v.inputs.map((x, n) => (
              <li
                key={x}
                className={`sv-in rounded-lg border px-3 py-2.5 text-xs ${x.startsWith("Next") ? "border-dashed border-line text-muted" : "border-line bg-bg"}`}
                style={i(n)}
              >
                {x}
              </li>
            ))}
          </ul>
          <span aria-hidden className="flow-x relative h-px w-full bg-line" style={{ "--d": "0.6s" } as CSSProperties} />
          <div
            className="sv-in flex flex-col gap-1.5 rounded-xl border border-accent/45 bg-accent/[0.08] px-4 py-5"
            style={i(v.inputs.length)}
          >
            <span className="text-sm text-accent">{v.output.name}</span>
            <span className="text-xs text-muted">{v.output.note}</span>
          </div>
        </div>
      );

    case "monitor":
      return (
        <div className="relative sm:pb-20">
          <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-bg">
            {v.pipelines.map((p, n) => (
              <li key={p.name} className="sv-in flex items-center gap-3 px-4 py-3" style={i(n)}>
                <span
                  className={`size-2 shrink-0 rounded-full ${p.status === "ok" ? "bg-accent" : p.status === "run" ? "sv-pulse bg-amber" : "bg-warn"}`}
                />
                <span className="flex-1 text-[0.8rem]">{p.name}</span>
                <span aria-hidden className="hidden items-end gap-0.5 sm:flex">
                  {[5, 8, 6, 9, 7, 10, 8].map((h, b) => (
                    <span
                      key={b}
                      className={`w-1 rounded-sm ${p.status === "fail" && b === 6 ? "bg-warn" : "bg-line"}`}
                      style={{ height: `${h + (p.status === "fail" && b === 6 ? -6 : 0)}px` }}
                    />
                  ))}
                </span>
                <span
                  className={`w-14 text-right text-[0.7rem] ${p.status === "ok" ? "text-accent" : p.status === "run" ? "text-amber" : "text-warn"}`}
                >
                  {p.status === "ok" ? "healthy" : p.status === "run" ? "running" : "failed"}
                </span>
              </li>
            ))}
          </ul>
          <div
            className="sv-in sv-toast mt-4 flex items-start gap-3 rounded-xl border border-warn/40 bg-surface px-4 py-3 shadow-2xl sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[19rem]"
            style={i(v.pipelines.length + 2)}
          >
            <span className="mt-1 size-2 shrink-0 rounded-full bg-warn" />
            <span className="flex flex-col gap-0.5">
              <span className="text-[0.8rem] text-warn">{v.alert.title}</span>
              <span className="text-xs leading-snug text-muted">{v.alert.body}</span>
            </span>
          </div>
        </div>
      );

    case "catalog":
      return (
        <div className="flex flex-col gap-4">
          <div className="sv-in flex items-center gap-3 rounded-full border border-line bg-bg px-4 py-2.5" style={i(0)}>
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="7" cy="7" r="4.5" />
              <path d="m10.5 10.5 3 3" />
            </svg>
            <span className="text-[0.8rem]">
              <span className="sv-type">{v.query}</span>
              <span className="sv-caret ml-px inline-block h-3.5 w-px translate-y-0.5 bg-accent" />
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <ul className="flex flex-col gap-2">
              {v.datasets.map((d, n) => (
                <li
                  key={d.name}
                  className={`sv-in rounded-lg border px-3 py-2.5 ${n === 0 ? "border-accent/45 bg-accent/[0.07]" : "border-line"}`}
                  style={i(n + 1)}
                >
                  <span className="block text-[0.8rem]">{d.name}</span>
                  <span className="text-[0.68rem] text-muted">{d.meta}</span>
                </li>
              ))}
            </ul>
            <div className="sv-in rounded-lg border border-line bg-bg" style={i(v.datasets.length + 1)}>
              <div className="grid grid-cols-4 border-b border-line px-3 py-2 text-[0.65rem] text-muted">
                {v.columns.map((c) => (
                  <span key={c} className="truncate">
                    {c}
                  </span>
                ))}
              </div>
              {[0, 1, 2, 3].map((r) => (
                <div key={r} className="grid grid-cols-4 gap-2 px-3 py-2">
                  {v.columns.map((c, k) => (
                    <span key={c} className="sv-shimmer h-2 rounded-full bg-line" style={{ width: `${55 + ((r + k) % 3) * 18}%` }} />
                  ))}
                </div>
              ))}
              <div className="flex gap-2 border-t border-line px-3 py-2.5">
                <span className="rounded-full bg-accent px-3 py-1 text-[0.68rem] text-bg">Download CSV</span>
                <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] text-muted">API</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "chat":
      return (
        <div className="flex min-h-[15rem] flex-col justify-end gap-3">
          <p className="sv-in ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-[0.85rem] text-bg" style={i(0)}>
            {v.question}
          </p>
          <div className="sv-in relative max-w-[85%]" style={i(2)}>
            <span aria-hidden className="sv-typing absolute top-0 left-0 flex gap-1 rounded-2xl rounded-bl-md border border-line bg-bg px-4 py-3.5">
              <span className="size-1.5 rounded-full bg-muted" />
              <span className="size-1.5 rounded-full bg-muted" />
              <span className="size-1.5 rounded-full bg-muted" />
            </span>
            <p className="sv-answer rounded-2xl rounded-bl-md border border-line bg-bg px-4 py-2.5 text-[0.85rem] leading-relaxed">
              {v.answer}
            </p>
          </div>
          <div aria-hidden className="mt-2 flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted">
            Ask about your data…
          </div>
        </div>
      );

    case "compare":
      return (
        <div className="flex flex-col gap-7">
          <p className="sv-in flex items-baseline gap-3" style={i(0)}>
            <span className="tnum text-[clamp(3rem,6vw,5rem)] leading-none font-extralight tracking-[-0.05em] text-accent">
              {v.headline.value}
            </span>
            <span className="text-sm text-muted">{v.headline.label}</span>
          </p>
          <ul className="flex flex-col gap-5">
            {v.rows.map((r, n) => (
              <li key={r.label} className="sv-in flex flex-col gap-2" style={i(n + 1)}>
                <span className="flex justify-between gap-4 text-xs text-muted">
                  <span>{r.label}</span>
                  <span className={`tnum ${r.good ? "text-accent" : "text-warn"}`}>{r.value}</span>
                </span>
                <span className="h-2.5 overflow-hidden rounded-full bg-bg">
                  <span
                    className={`sv-bar block h-full rounded-full ${r.good ? "bg-accent" : "bg-warn/80"}`}
                    style={i(n + 1, { width: `${Math.max(r.size, 0.015) * 100}%` })}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "queue":
      return (
        <ul className="flex flex-col gap-2.5">
          {v.items.map((it, n) => (
            <li
              key={it.text}
              className="sv-in flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3"
              style={i(n, { marginLeft: `${(n % 2) * 6}%`, marginRight: `${((n + 1) % 2) * 6}%` })}
            >
              <span className="rounded-full border border-line px-2 py-0.5 text-[0.65rem] text-muted">{it.category}</span>
              <span className="flex-1 truncate text-[0.82rem]">{it.text}</span>
              <span className="flex size-6 items-center justify-center rounded-full border border-dashed border-muted/60 text-xs text-muted">
                ?
              </span>
            </li>
          ))}
          <li className="sv-in pt-1 text-center text-xs text-muted" style={i(v.items.length)}>
            + hundreds of thousands more each year
          </li>
        </ul>
      );

    case "funnel":
      return (
        <ol className="flex flex-col items-center gap-2">
          {v.steps.map((s, n) => (
            <li
              key={s.value}
              className={`sv-in flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${n === v.steps.length - 1 ? "border-accent/45 bg-accent/[0.08]" : "border-line bg-bg"}`}
              style={i(n, { width: `${Math.max(s.size * 100, 58)}%` })}
            >
              <span className={`tnum text-lg font-light tracking-[-0.02em] ${n === v.steps.length - 1 ? "text-accent" : ""}`}>
                {s.value}
              </span>
              <span className="text-right text-[0.7rem] leading-tight text-muted">{s.label}</span>
            </li>
          ))}
        </ol>
      );

    case "explain": {
      const parts = splitHighlights(v.text, v.highlights);
      return (
        <div className="flex flex-col gap-5">
          <div className="sv-in rounded-xl border border-line bg-bg p-4" style={i(0)}>
            <span className="text-[0.68rem] text-muted">Citizen report</span>
            <p className="mt-2 text-[0.95rem] leading-relaxed">
              {parts.map((p, n) =>
                p.hit ? (
                  <mark key={n} className="sv-mark rounded bg-transparent px-0.5 text-text" style={i(n)}>
                    {p.text}
                  </mark>
                ) : (
                  <Fragment key={n}>{p.text}</Fragment>
                ),
              )}
            </p>
          </div>
          <div className="sv-in flex flex-col gap-3 rounded-xl border border-line p-4" style={i(3)}>
            <span className="flex items-center justify-between gap-4">
              <span className="text-[0.68rem] text-muted">Breach risk</span>
              <LevelBadge level={v.level} />
            </span>
            <span className="h-1.5 overflow-hidden rounded-full bg-bg">
              <span className="sv-bar block h-full w-[82%] rounded-full bg-warn/80" style={i(4)} />
            </span>
            <span className="text-[0.82rem] leading-snug text-muted">
              <span className="text-text">Why: </span>
              {v.reason}
            </span>
          </div>
        </div>
      );
    }

    case "board":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {v.columns.map((c, ci) => (
            <div key={c.title} className="flex flex-col gap-2">
              <span className="sv-in flex justify-between text-[0.7rem] text-muted" style={i(ci * 4)}>
                {c.title}
                <span className="tnum">{c.rows.length}</span>
              </span>
              {c.rows.map((r, n) => (
                <div
                  key={r.id}
                  className="sv-in flex items-center gap-3 rounded-lg border border-line bg-bg px-3 py-2.5"
                  style={i(ci * 4 + n + 1)}
                >
                  <span className="tnum text-[0.68rem] text-muted">{r.id}</span>
                  <span className="flex-1 truncate text-[0.8rem]">{r.label}</span>
                  <LevelBadge level={r.level} />
                </div>
              ))}
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-line bg-bg">
          <table className="w-full min-w-[26rem] text-left text-[0.75rem]">
            <thead>
              <tr className="border-b border-line">
                {v.columns.map((c, k) => (
                  <th
                    key={c}
                    className={`sv-in px-3 py-2.5 font-normal whitespace-nowrap ${v.fresh?.includes(k) ? "text-accent" : "text-muted"}`}
                    style={i(0)}
                  >
                    {c}
                    {v.fresh?.includes(k) && <span className="ml-1 text-[0.6rem]">new</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {v.rows.map((row, r) => (
                <tr key={r} className="sv-in border-b border-line/60 last:border-0" style={i(r + 1)}>
                  {row.map((cell, k) => (
                    <td
                      key={k}
                      className={`tnum px-3 py-2.5 whitespace-nowrap ${v.fresh?.includes(k) ? "bg-accent/[0.07] text-accent" : ""}`}
                    >
                      {cell ?? (
                        <span className="rounded border border-dashed border-warn/60 px-1.5 py-0.5 text-[0.68rem] text-warn">
                          null
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "joins":
      return (
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_3rem_minmax(0,0.8fr)]">
          <div className="grid grid-cols-2 gap-2">
            {v.tables.map((t, n) => (
              <TableCard key={t.name} name={t.name} cols={t.cols} style={i(n)} />
            ))}
          </div>
          <span aria-hidden className="flow-x relative hidden h-px w-full bg-line sm:block" style={{ "--d": "0.5s" } as CSSProperties} />
          <TableCard name={v.output.name} cols={v.output.cols} style={i(v.tables.length)} accent />
        </div>
      );

    case "tiers":
      return (
        <ol className="flex flex-col gap-3">
          {v.tiers.map((t, n) => (
            <li key={t.name} className="sv-in flex flex-col gap-2" style={i(n)}>
              <span className="flex items-baseline justify-between gap-4">
                <span className={`text-lg font-light tracking-[-0.02em] ${n === 0 ? "text-accent" : ""}`}>{t.name}</span>
                <span className="text-xs text-muted">{t.rule}</span>
              </span>
              <span className="h-9 overflow-hidden rounded-lg bg-bg">
                <span
                  className={`sv-bar block h-full rounded-lg ${n === 0 ? "bg-accent" : n === 1 ? "bg-accent/45" : "bg-accent/20"}`}
                  style={i(n, { width: `${t.size * 100}%` })}
                />
              </span>
            </li>
          ))}
        </ol>
      );
  }
}

/** Monthly candlesticks drawn from real data; bars rise in left to right. */
function Candles({ bars, from, to, stats }: Extract<Visual, { type: "candles" }>) {
  const W = 720;
  const H = 240;
  const lo = Math.min(...bars.map((b) => b[2]));
  const hi = Math.max(...bars.map((b) => b[1]));
  const y = (v: number) => H - 6 - ((v - lo) / (hi - lo)) * (H - 12);
  const step = W / bars.length;
  const body = Math.max(step * 0.58, 2);
  const last = bars[bars.length - 1][3];
  return (
    <div className="flex flex-col gap-5">
      <div className="sv-in flex items-baseline justify-between gap-4" style={i(0)}>
        <span className="tnum text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-extralight tracking-[-0.04em]">
          {last.toLocaleString("en-US")}
          <span className="ml-2 text-xs tracking-normal text-muted">USDT</span>
        </span>
        <span className="text-xs text-muted">
          {from} – {to}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label="Bitcoin monthly candlestick chart">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="var(--line)" strokeDasharray="2 6" />
        ))}
        {bars.map(([o, h, l, c], k) => {
          const up = c >= o;
          const x = k * step + step / 2;
          return (
            <g
              key={k}
              className="sv-candle"
              style={{ "--i": k, color: up ? "var(--accent)" : "var(--warn)" } as CSSProperties}
            >
              <line x1={x} x2={x} y1={y(h)} y2={y(l)} stroke="currentColor" strokeWidth={1} opacity={0.7} />
              <rect
                x={x - body / 2}
                y={y(Math.max(o, c))}
                width={body}
                height={Math.max(Math.abs(y(o) - y(c)), 1)}
                rx={1}
                fill="currentColor"
                fillOpacity={up ? 0.9 : 0.75}
              />
            </g>
          );
        })}
      </svg>
      <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {stats.map((s, n) => (
          <div key={s.label} className="sv-in flex flex-col gap-1 bg-bg px-4 py-3" style={i(n + 2)}>
            <dt className="order-2 text-[0.68rem] text-muted">{s.label}</dt>
            <dd className="tnum text-lg font-light tracking-[-0.02em]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** A live trade tape scrolling past, the path it takes, and its latency. */
function Stream({ trades, stages, latency }: Extract<Visual, { type: "stream" }>) {
  const rows = [...trades, ...trades]; // doubled so the tape loops seamlessly
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        {stages.map((s, k) => (
          <Fragment key={s.name}>
            {k > 0 && (
              <span
                aria-hidden
                className="flow-x relative h-px min-w-3 flex-[0.4] bg-line"
                style={{ "--d": `${k * 0.3}s` } as CSSProperties}
              />
            )}
            <div
              className="sv-in flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl border border-line bg-bg px-2 py-2.5 text-center"
              style={i(k)}
            >
              <span className="text-[0.8rem] leading-tight">{s.name}</span>
              <span className="text-[0.66rem] text-muted">{s.note}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <div
        className="sv-in relative h-[11.5rem] overflow-hidden rounded-xl border border-line bg-bg"
        style={i(stages.length)}
      >
        <ul className="sv-tape flex flex-col" aria-label="Example trades">
          {rows.map((t, n) => (
            <li
              key={n}
              aria-hidden={n >= trades.length}
              className="tnum grid grid-cols-[5.5rem_1fr_auto_3.2rem] items-center gap-3 border-b border-line px-4 py-2.5 text-[0.75rem]"
            >
              <span>{t.symbol.replace("USDT", "")}<span className="text-muted">/USDT</span></span>
              <span className="text-right">{t.price}</span>
              <span className="text-right text-muted">{t.qty}</span>
              <span className={`text-right ${t.side === "buy" ? "text-accent" : "text-warn"}`}>{t.side}</span>
            </li>
          ))}
        </ul>
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg to-transparent" />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-bg to-transparent" />
      </div>
      <p className="sv-in flex items-baseline gap-3" style={i(stages.length + 1)}>
        <span className="sv-pulse size-2 shrink-0 self-center rounded-full bg-accent" />
        <span className="tnum text-[clamp(2rem,3.4vw,3rem)] leading-none font-extralight tracking-[-0.04em] whitespace-nowrap text-accent">
          {latency.value}
        </span>
        <span className="text-sm text-muted">{latency.label}</span>
      </p>
    </div>
  );
}

function TableCard({ name, cols, style, accent }: { name: string; cols: string[]; style: CSSProperties; accent?: boolean }) {
  return (
    <div
      className={`sv-in rounded-lg border ${accent ? "border-accent/45 bg-accent/[0.07]" : "border-line bg-bg"}`}
      style={style}
    >
      <div className={`border-b px-3 py-2 text-[0.75rem] ${accent ? "border-accent/30 text-accent" : "border-line"}`}>{name}</div>
      <ul className="px-3 py-2">
        {cols.map((c) => (
          <li key={c} className="truncate text-[0.68rem] leading-5 text-muted">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function splitHighlights(text: string, hits: string[]) {
  const parts: { text: string; hit: boolean }[] = [];
  let rest = text;
  while (rest) {
    let best = -1;
    let word = "";
    for (const h of hits) {
      const at = rest.indexOf(h);
      if (at >= 0 && (best < 0 || at < best)) {
        best = at;
        word = h;
      }
    }
    if (best < 0) {
      parts.push({ text: rest, hit: false });
      break;
    }
    if (best > 0) parts.push({ text: rest.slice(0, best), hit: false });
    parts.push({ text: word, hit: true });
    rest = rest.slice(best + word.length);
  }
  return parts;
}
