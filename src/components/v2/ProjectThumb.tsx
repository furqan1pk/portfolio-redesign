"use client";
import { useEffect, useRef } from "react";

export type ThumbKind = "grid" | "bars" | "spikes" | "wave" | "pulse" | "dots";

export default function ProjectThumb({ kind }: { kind: ThumbKind }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    const draw = () => {
      t += 0.012;
      const r = c.getBoundingClientRect();
      const W = r.width, H = r.height;

      // bg gradient
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#13131a");
      g.addColorStop(1, "#0c0c10");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.fillStyle = "rgba(255,255,255,0.85)";

      if (kind === "grid") {
        // attention heatmap
        const N = 8, pad = 14, cell = (Math.min(W, H) - pad * 2) / N;
        const ox = (W - cell * N) / 2, oy = (H - cell * N) / 2;
        for (let i = 0; i < N; i++) {
          for (let j = 0; j < N; j++) {
            const v = (Math.sin(i * 0.9 + t) * Math.cos(j * 0.7 - t * 0.7) + 1) / 2;
            ctx.fillStyle = `rgba(${180 + v * 70},${200 + v * 55},255,${0.08 + v * 0.55})`;
            ctx.fillRect(ox + j * cell, oy + i * cell, cell - 1, cell - 1);
          }
        }
      } else if (kind === "bars") {
        const N = 10;
        const bw = W / (N * 1.5);
        const gap = bw * 0.5;
        for (let i = 0; i < N; i++) {
          const v = (Math.sin(i * 0.6 + t * 1.2) + 1) / 2;
          const h = 14 + v * (H - 30);
          ctx.fillStyle = `rgba(${200 + v * 50},${210 + v * 45},255,${0.4 + v * 0.5})`;
          ctx.fillRect(20 + i * (bw + gap), H - 10 - h, bw, h);
        }
      } else if (kind === "spikes") {
        const rows = 6;
        for (let row = 0; row < rows; row++) {
          const y = 18 + (row * (H - 30)) / rows;
          ctx.strokeStyle = "rgba(255,255,255,0.1)";
          ctx.beginPath();
          ctx.moveTo(12, y);
          ctx.lineTo(W - 12, y);
          ctx.stroke();
          for (let i = 0; i < 22; i++) {
            if (Math.sin(i * 1.7 + row * 2.3 + t * 1.5) > 0.3) {
              const x = 14 + (i / 22) * (W - 28);
              ctx.strokeStyle = "rgba(220,235,255,0.85)";
              ctx.beginPath();
              ctx.moveTo(x, y - 6);
              ctx.lineTo(x, y + 6);
              ctx.stroke();
            }
          }
        }
      } else if (kind === "wave") {
        ctx.strokeStyle = "rgba(220,230,255,0.85)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let x = 0; x < W; x++) {
          const y =
            H / 2 +
            Math.sin(x * 0.04 + t * 1.4) * 16 +
            Math.sin(x * 0.013 + t * 0.6) * 22;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (kind === "pulse") {
        // ECG-style
        ctx.strokeStyle = "rgba(220,230,255,0.85)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        const offset = (t * 40) % W;
        for (let x = 0; x < W; x++) {
          const xi = (x + offset) % W;
          const phase = (xi / W) * Math.PI * 4;
          let y = H / 2 + Math.sin(phase) * 1.5;
          const beat = xi % (W / 2);
          if (beat > W * 0.2 && beat < W * 0.22) y -= 22;
          else if (beat > W * 0.22 && beat < W * 0.24) y += 14;
          else if (beat > W * 0.24 && beat < W * 0.26) y -= 6;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (kind === "dots") {
        // scatter
        for (let i = 0; i < 60; i++) {
          const px = 14 + ((i * 37) % (W - 28));
          const py = 14 + ((i * 73 + Math.sin(i + t) * 40 + 200) % (H - 28));
          const a = 0.2 + ((Math.sin(i + t * 0.6) + 1) / 2) * 0.6;
          ctx.fillStyle = `rgba(220,230,255,${a})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [kind]);

  return <canvas ref={ref} />;
}
