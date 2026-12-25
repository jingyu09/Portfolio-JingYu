import { useCallback, useEffect, useRef } from "react";
import { hero } from "../data/portfolio";
import "./RequestFlow.css";

const STOCK = 40;
const COLS = 20;
// Vertical position of the first three layers, as a share of the canvas height.
const LINES = [0.2, 0.42, 0.64];
const GRID_TOP = 0.82;

const LABEL = 92; // px kept clear on the right for the layer names

const rand = (a, b) => a + Math.random() * (b - a);

// Hero visual: a simplified run of Blueprint Seckill. Requests rush in, the rate limiter drops
// some, Redis reserves stock, RabbitMQ lines the rest up, MySQL stores exactly 40 orders.
export default function RequestFlow() {
  const canvasRef = useRef(null);
  const soldRef = useRef(null);
  const stateRef = useRef(null);
  const rushRef = useRef(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const css = getComputedStyle(document.documentElement);
    const bone = css.getPropertyValue("--bone").trim();
    const signal = css.getPropertyValue("--signal").trim();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let visible = false;
    let dots = [];
    let queue = [];
    let cells = Array(STOCK).fill(0); // 0 empty, up to 1 stored
    let reserved = 0;
    let stored = 0;
    let spawnIn = 0;
    let burst = 26;
    let releaseIn = 0;
    let resetIn = 0;

    const lineY = (i) => Math.round(h * LINES[i]) + 0.5;
    const cellBox = (i) => {
      const gap = Math.max(3, w * 0.009);
      const size = (w - gap * (COLS - 1)) / COLS;
      const height = Math.min(size, (h * (1 - GRID_TOP) - gap) / 2);
      return {
        x: (i % COLS) * (size + gap),
        y: h - (2 - Math.floor(i / COLS)) * (height + gap) + gap,
        w: size,
        h: height
      };
    };

    const report = () => {
      if (soldRef.current) soldRef.current.textContent = `${stored} / ${STOCK}`;
      if (stateRef.current) stateRef.current.textContent = stored >= STOCK ? "Sold out" : "On sale";
    };

    const spawn = () => dots.push({ x: rand(3, w - LABEL), y: -4, vx: rand(-26, 26), vy: rand(0.3, 0.52), stage: 0, a: 1 });
    const reject = (d) => {
      d.stage = 9;
      d.vx = (d.x < w / 2 ? -1 : 1) * rand(30, 80);
    };

    const step = (dt) => {
      spawnIn -= dt;
      while (spawnIn <= 0) {
        spawn();
        if (burst > 0) burst -= 1;
        spawnIn += burst > 0 ? 0.016 : 0.05;
      }

      for (const d of dots) {
        if (d.stage === 9) {
          d.x += d.vx * dt;
          d.y += 14 * dt;
          d.a -= dt * 1.7;
        } else if (d.stage === 0) {
          d.x = Math.min(w - LABEL, Math.max(3, d.x + d.vx * dt));
          d.y += d.vy * h * dt;
          if (d.y >= lineY(0)) {
            if (Math.random() < 0.45) reject(d);
            else d.stage = 1;
          }
        } else if (d.stage === 1) {
          // past the limiter: drift into even lanes
          const lane = ((Math.floor((d.x / w) * COLS) + 0.5) / COLS) * w;
          d.x += (lane - d.x) * Math.min(1, dt * 5);
          d.y += 0.3 * h * dt;
          if (d.y >= lineY(1)) {
            if (reserved < STOCK) {
              d.cell = reserved;
              reserved += 1;
              d.stage = 2;
              queue.push(d);
            } else reject(d);
          }
        } else if (d.stage === 2) {
          // waiting in the queue, first in line on the left
          const tx = queue.indexOf(d) * (w / STOCK) + 3;
          const k = Math.min(1, dt * 6);
          d.x += (tx - d.x) * k;
          d.y += (lineY(2) - d.y) * k;
        } else if (d.stage === 3) {
          const b = cellBox(d.cell);
          const k = Math.min(1, dt * 9);
          d.x += (b.x + b.w / 2 - d.x) * k;
          d.y += (b.y + b.h / 2 - d.y) * k;
          if (Math.abs(b.y + b.h / 2 - d.y) < 2) {
            d.a = 0;
            cells[d.cell] = 0.01;
            stored += 1;
            report();
            if (stored >= STOCK) resetIn = 4;
          }
        }
      }
      dots = dots.filter((d) => d.a > 0);

      releaseIn -= dt;
      if (releaseIn <= 0 && queue.length && Math.abs(queue[0].y - lineY(2)) < 3) {
        queue.shift().stage = 3;
        releaseIn = 0.13;
      }

      cells = cells.map((c) => (c > 0 && c < 1 ? Math.min(1, c + dt * 4) : c));
      if (resetIn > 0) {
        resetIn -= dt;
        if (resetIn <= 0) {
          cells = Array(STOCK).fill(0);
          reserved = 0;
          stored = 0;
          burst = 26;
          report();
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = bone;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.2;
      LINES.forEach((_, i) => {
        ctx.beginPath();
        ctx.moveTo(0, lineY(i));
        ctx.lineTo(w, lineY(i));
        ctx.stroke();
      });
      cells.forEach((c, i) => {
        const b = cellBox(i);
        ctx.globalAlpha = 0.2;
        ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
        if (c > 0) {
          ctx.globalAlpha = 0.9 * c;
          ctx.fillStyle = bone;
          ctx.fillRect(b.x, b.y, b.w, b.h);
        }
      });
      for (const d of dots) {
        ctx.fillStyle = d.stage === 9 ? signal : bone;
        // fade in over the first stretch, so requests do not pop into view
        ctx.globalAlpha = Math.max(0, d.a) * (d.stage === 0 ? 0.7 * Math.min(1, Math.max(0, d.y) / (h * 0.1)) : 0.95);
        ctx.fillRect(d.x - 2.5, d.y - 2.5, 5, 5);
      }
      ctx.globalAlpha = 1;
    };

    const frame = (t) => {
      step(Math.min(0.05, (t - last) / 1000 || 0));
      last = t;
      draw();
      raf = requestAnimationFrame(frame);
    };

    // Reduced motion: one finished picture, all 40 orders stored.
    const drawStill = () => {
      dots = [];
      queue = [];
      cells = Array(STOCK).fill(1);
      stored = STOCK;
      report();
      draw();
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      if (still.matches) drawStill();
      else if (visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    const inView = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });

    rushRef.current = () => {
      burst = Math.min(160, burst + 90);
    };
    resize.observe(canvas);
    inView.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    still.addEventListener("change", sync);
    report();
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      inView.disconnect();
      document.removeEventListener("visibilitychange", sync);
      still.removeEventListener("change", sync);
    };
  }, []);

  const rush = useCallback(() => rushRef.current(), []);

  return (
    <figure className="flow enter" style={{ "--d": "240ms" }}>
      <div className="flow-stage">
        <canvas ref={canvasRef} className="flow-canvas" role="img" aria-label={hero.flow.alt} />
        {hero.flow.layers.map((name, i) => (
          <span className="flow-layer" key={name} style={{ top: `${[...LINES, GRID_TOP][i] * 100}%` }} aria-hidden="true">
            {name}
          </span>
        ))}
      </div>
      <figcaption className="flow-bar">
        <span className="flow-note">{hero.flow.caption}</span>
        <span className="flow-count" aria-hidden="true">
          <span ref={stateRef} /> <span ref={soldRef} />
        </span>
        <button type="button" className="flow-rush" onClick={rush}>
          Send a rush
        </button>
      </figcaption>
    </figure>
  );
}
