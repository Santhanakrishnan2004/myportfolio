"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { drawLand, drawSky, STOPS, type View } from "./scene";
import { stops } from "@/content/stops";
import { site } from "@/content/site";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Fixed sky behind the page and fixed land in front of it. Scrolling moves the
 * train along the line, so the text rises from behind the landscape.
 */
export function Journey() {
  const sky = useRef<HTMLCanvasElement>(null);
  const land = useRef<HTMLCanvasElement>(null);
  const header = useRef<HTMLElement>(null);
  const [here, setHere] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = sky.current!;
    const b = land.current!;
    const ga = a.getContext("2d")!;
    const gb = b.getContext("2d")!;
    let W = 0;
    let H = 0;
    let keys: { at: number; cam: number; time: number; size: number; pos: number }[] = [];
    let raf = 0;
    let last = -1;

    const measure = () => {
      W = innerWidth;
      H = a.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75);
      for (const [cv, g] of [[a, ga], [b, gb]] as const) {
        cv.width = W * dpr;
        cv.height = H * dpr;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const small = W < 760 ? 0.24 : 0.29;
      const big = W < 760 ? 0.36 : 0.46;
      keys = [];
      const els = [...document.querySelectorAll<HTMLElement>("[data-stop]")];
      els.forEach((el, i) => {
        const top = el.getBoundingClientRect().top + scrollY;
        const end = document.documentElement.scrollHeight - H;
        const { x, time } = STOPS[i];
        const lastOne = i === els.length - 1;
        const size = i === 0 ? big : lastOne ? (big + small) / 2 - 0.02 : small;
        const from = i === 0 ? 0 : Math.min(end - 2, top - H * 0.45);
        const to = lastOne ? end : Math.max(from + 1, top + el.offsetHeight - H * 0.6);
        const slack = i === 0 ? 0 : 70;
        keys.push({ at: from, cam: x - slack, time, size, pos: i }, { at: i === 0 ? H * 0.08 : to, cam: x + slack, time, size, pos: i });
      });
      last = -1;
    };
    const target = () => {
      const y = scrollY;
      let k = keys.findIndex((q) => q.at > y);
      if (k === -1) k = keys.length - 1;
      if (k === 0) k = 1;
      const p = keys[k - 1];
      const q = keys[k];
      const t = Math.max(0, Math.min(1, (y - p.at) / (q.at - p.at || 1)));
      return { cam: lerp(p.cam, q.cam, t), time: lerp(p.time, q.time, t), size: lerp(p.size, q.size, t), pos: lerp(p.pos, q.pos, t) };
    };

    measure();
    const now = target();
    const view: View & { pos: number } = { ...now, clock: 0 };
    let shown = -1;
    const frame = (ms: number) => {
      raf = requestAnimationFrame(frame);
      const t = target();
      const k = still ? 1 : 0.085;
      view.cam += (t.cam - view.cam) * k;
      view.time += (t.time - view.time) * k;
      view.size += (t.size - view.size) * k;
      view.pos += (t.pos - view.pos) * k;
      view.clock = still ? 0 : ms / 1000;
      if (still && last === scrollY) return;
      last = scrollY;
      drawSky(ga, W, H, view);
      drawLand(gb, W, H, view);
      header.current?.style.setProperty("--p", String(view.pos / (STOPS.length - 1)));
      const n = Math.round(view.pos);
      if (n !== shown) setHere((shown = n));
    };
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <canvas ref={sky} className="sky" aria-hidden="true" />
      <canvas ref={land} className="land" aria-hidden="true" />
      <header ref={header} className="line" data-open={open || undefined}>
        <button type="button" aria-expanded={open} aria-controls="stops" onClick={() => setOpen(!open)}>
          <span className="sr">{open ? "Close" : "Open"} the list of stops. Now at </span>
          {stops[here].short}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} /></svg>
        </button>
        <nav id="stops" aria-label="Stops">
          <span className="rail" aria-hidden="true"><span className="marker" /></span>
          {stops.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} aria-current={i === here ? "location" : undefined} data-past={i <= here || undefined} onClick={() => setOpen(false)}>
              {s.short}
            </a>
          ))}
        </nav>
        <Link href={site.resumePage} className="to-resume">Résumé</Link>
        <span className="track" aria-hidden="true"><span className="marker" /></span>
      </header>
    </>
  );
}
