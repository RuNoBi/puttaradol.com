"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Slide } from "@/content/stories";
import { StoryVisual } from "./StoryVisual";

type LenisLike = {
  scrollTo: (
    y: number,
    o?: { duration?: number; lock?: boolean; force?: boolean; onComplete?: () => void },
  ) => void;
};

/**
 * A case study told as a slide deck. On large screens the stage pins and
 * scrolling steps through the slides: text slides up through a mask while the
 * visual wipes in behind it. Phones and reduced-motion users get the same
 * slides stacked, each animating in as it scrolls into view.
 */
export function ProjectStory({ slides }: { slides: Slide[] }) {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const slideEls = gsap.utils.toArray<HTMLElement>("[data-slide]", el);
      const navEls = gsap.utils.toArray<HTMLButtonElement>("[data-goto]", el);
      const n = slideEls.length;
      const mm = gsap.matchMedia();

      mm.add(
        {
          deck: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          // GSAP only runs the callback when some condition matches, so the
          // stacked layout needs its own query.
          stacked: "(max-width: 1023.98px), (prefers-reduced-motion: reduce)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { deck, reduce } = ctx.conditions as { deck: boolean; reduce: boolean };

          if (deck) {
            el.setAttribute("data-deck", "");
            let current = -1;
            const show = (k: number) => {
              if (k === current) return;
              current = k;
              slideEls.forEach((s, j) => {
                s.classList.toggle("is-active", j === k);
                s.classList.toggle("is-past", j < k);
                s.toggleAttribute("inert", j !== k);
              });
              navEls.forEach((b, j) => b.toggleAttribute("data-on", j === k));
              if (counter.current) counter.current.textContent = String(k + 1).padStart(2, "0");
            };
            show(0);

            // Each slide owns an equal slice of the pinned scroll; it rests at
            // the middle of its slice.
            // eslint-disable-next-line prefer-const -- assigned below, read lazily
            let st: ScrollTrigger | undefined;
            const pos = (k: number) => (st ? st.start + ((k + 0.5) / n) * (st.end - st.start) : window.scrollY);
            let moving = false;
            let lastStep = 0;
            const go = (k: number, duration = 0.9) => {
              const target = Math.max(0, Math.min(n - 1, k));
              moving = true;
              lastStep = performance.now();
              show(target);
              const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
              const done = () => (moving = false);
              if (lenis) lenis.scrollTo(pos(target), { duration, lock: true, force: true, onComplete: done });
              else {
                window.scrollTo({ top: pos(target), behavior: "smooth" });
                window.setTimeout(done, duration * 1000);
              }
            };

            st = ScrollTrigger.create({
              trigger: el.querySelector<HTMLElement>("[data-stage]"),
              start: "top top",
              end: () => `+=${n * window.innerHeight * 0.75}`,
              pin: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (!moving) show(Math.min(n - 1, Math.floor(self.progress * n)));
                gsap.set(el.querySelector("[data-bar]"), { scaleX: (current + 1) / n });
              },
              // Arriving from either side lands exactly on the first or last slide.
              // (These can fire during create() when the page opens already
              // scrolled — e.g. a client navigation — before `st` is assigned.)
              onEnter: () => st && go(0, 0.7),
              onEnterBack: () => st && go(n - 1, 0.7),
            });

            // While the deck is on screen, one wheel gesture or key press moves
            // exactly one slide. Trackpad momentum from the same swipe is
            // swallowed, so a flick can't skip slides.
            let lastWheel = 0;
            const step = (dir: number, e: Event) => {
              if (!st?.isActive) return;
              const next = current + dir;
              if (next < 0 || next > n - 1) return; // let the page continue past the deck
              e.preventDefault();
              e.stopPropagation();
              const now = performance.now();
              const fresh = now - lastWheel > 160 || now - lastStep > 1100;
              if (!moving && fresh) go(next);
            };
            const onWheel = (e: WheelEvent) => {
              if (Math.abs(e.deltaY) < 3) return;
              step(Math.sign(e.deltaY), e);
              lastWheel = performance.now();
            };
            const onKey = (e: KeyboardEvent) => {
              const down = ["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey;
              const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
              if (down || up) step(down ? 1 : -1, e);
            };
            window.addEventListener("wheel", onWheel, { capture: true, passive: false });
            window.addEventListener("keydown", onKey, { capture: true });

            const handlers = navEls.map((b, k) => {
              const h = () => go(k, 1.1);
              b.addEventListener("click", h);
              return h;
            });

            // Skip: jump past the whole deck to the details below it.
            const skipEl = el.querySelector<HTMLButtonElement>("[data-skip]");
            const skip = () => {
              moving = true;
              show(n - 1);
              const y = el.getBoundingClientRect().bottom + window.scrollY - 1;
              const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
              const done = () => (moving = false);
              if (lenis) lenis.scrollTo(y, { duration: 1.2, lock: true, force: true, onComplete: done });
              else {
                window.scrollTo({ top: y, behavior: "smooth" });
                window.setTimeout(done, 1200);
              }
            };
            skipEl?.addEventListener("click", skip);

            return () => {
              window.removeEventListener("wheel", onWheel, { capture: true });
              window.removeEventListener("keydown", onKey, { capture: true });
              navEls.forEach((b, k) => b.removeEventListener("click", handlers[k]));
              skipEl?.removeEventListener("click", skip);
              el.removeAttribute("data-deck");
              slideEls.forEach((s) => {
                s.classList.remove("is-active", "is-past");
                s.removeAttribute("inert");
              });
            };
          }

          // Stacked: each slide plays its visual once it is mostly in view.
          if (reduce) {
            slideEls.forEach((s) => s.classList.add("is-active"));
            return () => slideEls.forEach((s) => s.classList.remove("is-active"));
          }
          const io = new IntersectionObserver(
            (entries) =>
              entries.forEach((e) => {
                if (!e.isIntersecting) return;
                e.target.classList.add("is-active");
                io.unobserve(e.target);
              }),
            { threshold: 0.3 },
          );
          slideEls.forEach((s) => io.observe(s));
          return () => {
            io.disconnect();
            slideEls.forEach((s) => s.classList.remove("is-active"));
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Project story" className="story overflow-x-clip">
      <div data-stage className="story-stage">
        {slides.map((s, k) => (
          <article key={s.label} data-slide className="story-slide">
            <div className="story-text flex flex-col gap-6">
              <p className="eyebrow" style={{ "--i": 0 } as React.CSSProperties}>
                <span className="tnum text-accent">{String(k + 1).padStart(2, "0")}</span> {s.label}
              </p>
              <h2
                className="max-w-[16ch] text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.02] font-light tracking-[-0.04em] text-balance"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                {s.title}
              </h2>
              <p
                className="max-w-[46ch] text-[1.05rem] leading-relaxed text-muted md:text-lg"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                {s.body}
              </p>
            </div>
            <figure className="story-visual relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-[12%] -z-10 rounded-full"
                style={{
                  background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 11%, transparent), transparent)",
                }}
              />
              <StoryVisual visual={s.visual} />
            </figure>
          </article>
        ))}

        {/* Deck controls — only shown while pinned */}
        <div className="story-nav absolute inset-x-[var(--gutter)] bottom-7 items-center gap-6 text-label tracking-[0.18em] text-muted uppercase">
          <span className="tnum shrink-0">
            <span ref={counter} className="text-text">
              01
            </span>{" "}
            / {String(slides.length).padStart(2, "0")}
          </span>
          <span className="relative h-px w-24 shrink-0 bg-line">
            <span data-bar className="absolute inset-0 origin-left scale-x-0 bg-accent" />
          </span>
          <ol className="flex flex-wrap gap-x-5 gap-y-2">
            {slides.map((s) => (
              <li key={s.label}>
                <button
                  type="button"
                  data-goto
                  className="tracking-[0.18em] uppercase transition-colors hover:text-text data-[on]:text-accent"
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ol>
          <span className="ml-auto flex shrink-0 items-center gap-5">
            <span className="hidden xl:inline">Scroll to step through</span>
            <button
              type="button"
              data-skip
              className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 tracking-[0.18em] uppercase transition-colors duration-300 hover:border-accent hover:text-text"
            >
              Skip slides
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}
