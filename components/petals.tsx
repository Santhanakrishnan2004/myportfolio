"use client";

import { useEffect, useRef } from "react";

type Petal = { x: number; y: number; vx: number; vy: number; turn: number; spin: number; size: number; age: number; life: number; color: string };

const COLORS = ["#ff9c1a", "#ffc917", "#f47a12", "#ffb52e"];
const MAX = 70;

/** Marigold petals that fall from the cursor. Mouse only, and off for reduced motion. */
export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!;
    const g = canvas.getContext("2d")!;
    const petals: Petal[] = [];
    let raf = 0;
    let before = 0;
    let px = -1;
    let py = -1;
    let walked = 0;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const add = (x: number, y: number, speed: number, up: number) => {
      if (petals.length >= MAX) return;
      const a = Math.random() * Math.PI * 2;
      petals.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - up,
        turn: a,
        spin: (Math.random() - 0.5) * 6,
        size: 4 + Math.random() * 3.5,
        age: 0,
        life: 0.8 + Math.random() * 0.6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      if (!raf) {
        before = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.04, Math.max(0, (now - before) / 1000));
      before = now;
      g.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.age += dt;
        if (p.age >= p.life) {
          petals.splice(i, 1);
          continue;
        }
        p.vy += 150 * dt;
        p.vx *= 1 - 1.6 * dt;
        p.x += (p.vx + Math.sin(p.age * 7 + p.turn) * 16) * dt;
        p.y += p.vy * dt;
        const left = 1 - p.age / p.life;
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.turn + p.spin * p.age);
        g.globalAlpha = Math.min(1, left * 2.2);
        g.fillStyle = p.color;
        g.beginPath();
        g.moveTo(0, p.size);
        g.bezierCurveTo(-p.size * 1.1, 0, -p.size * 0.7, -p.size, 0, -p.size * 0.7);
        g.bezierCurveTo(p.size * 0.7, -p.size, p.size * 1.1, 0, 0, p.size);
        g.fill();
        g.restore();
      }
      // The loop stops when the last petal is gone.
      raf = petals.length ? requestAnimationFrame(frame) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (px >= 0) walked += Math.hypot(e.clientX - px, e.clientY - py);
      px = e.clientX;
      py = e.clientY;
      if (walked > 46) {
        walked = 0;
        add(px + 8, py + 16, 18, 0);
      }
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      for (let i = 0; i < 12; i++) add(e.clientX, e.clientY, 60 + Math.random() * 90, 50);
    };

    size();
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
    };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
