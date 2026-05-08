"use client";
import { useEffect, useRef } from "react";

type Node = { x: number; y: number; z: number; li: number; i: number; phase: number };
type Edge = [Node, Node, number];

export default function NeuralCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // 5-layer neural net
    const layers = [4, 7, 10, 7, 3];
    const nodes: Node[] = [];
    const layerSpacing = 2.2;
    layers.forEach((count, li) => {
      const x = (li - (layers.length - 1) / 2) * layerSpacing;
      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * 0.85;
        nodes.push({ x, y, z: 0, li, i, phase: Math.random() * Math.PI * 2 });
      }
    });

    const edges: Edge[] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      const a = nodes.filter((n) => n.li === l);
      const b = nodes.filter((n) => n.li === l + 1);
      a.forEach((n1) => b.forEach((n2) => edges.push([n1, n2, Math.random()])));
    }

    let scrollT = 0;
    let target = 0;
    const onScroll = () => {
      target = Math.min(1, window.scrollY / (window.innerHeight * 1.2));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let t = 0;
    const project = (p: Node, rotY: number, rotX: number) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      let x = p.x, y = p.y, z = p.z;
      // Y rotation
      const xz = x * cy - z * sy;
      const zz = x * sy + z * cy;
      x = xz; z = zz;
      // X rotation
      const yz = y * cx - z * sx;
      const zz2 = y * sx + z * cx;
      y = yz; z = zz2;
      // perspective
      const fov = 540;
      const dist = 7;
      const k = fov / (dist + z);
      return { x: W / 2 + x * k, y: H / 2 + y * k, k, z };
    };

    const frame = () => {
      t += 0.006;
      scrollT += (target - scrollT) * 0.06;
      ctx.clearRect(0, 0, W, H);

      // background subtle gradient
      const g = ctx.createRadialGradient(W / 2, H * 0.4, 50, W / 2, H * 0.4, Math.max(W, H) * 0.7);
      g.addColorStop(0, "rgba(60,72,120,0.18)");
      g.addColorStop(1, "rgba(10,10,12,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      const rotY = t * 0.3 + scrollT * 1.6;
      const rotX = -0.12 + scrollT * 0.4 + Math.sin(t * 0.2) * 0.04;

      // project nodes
      const ps = nodes.map((n) => ({ n, p: project(n, rotY, rotX) }));

      // sort edges by avg z (back-to-front)
      const ee = edges
        .map(([a, b, r]) => {
          const pa = ps[nodes.indexOf(a)].p;
          const pb = ps[nodes.indexOf(b)].p;
          return { pa, pb, r, a, b, z: (pa.z + pb.z) / 2 };
        })
        .sort((u, v) => v.z - u.z);

      // signal pulse along scrollT
      const pulseLayer = scrollT * (layers.length - 1);
      const fired = (li: number) => {
        const d = Math.abs(li - pulseLayer);
        return Math.max(0, 1 - d * 1.2);
      };

      // edges
      for (const e of ee) {
        const lit = (fired(e.a.li) + fired(e.b.li)) / 2;
        const alpha = 0.05 + lit * 0.45;
        ctx.strokeStyle = `rgba(${180 + lit * 60},${190 + lit * 55},${230 + lit * 25},${alpha})`;
        ctx.lineWidth = 0.5 + lit * 0.8;
        ctx.beginPath();
        ctx.moveTo(e.pa.x, e.pa.y);
        ctx.lineTo(e.pb.x, e.pb.y);
        ctx.stroke();

        // signal bead traveling
        if (lit > 0.4 && e.r < 0.55) {
          const tt = (Math.sin(t * 2 + e.r * 9 + e.a.li) + 1) / 2;
          const bx = e.pa.x + (e.pb.x - e.pa.x) * tt;
          const by = e.pa.y + (e.pb.y - e.pa.y) * tt;
          ctx.fillStyle = `rgba(220,235,255,${lit * 0.9})`;
          ctx.beginPath();
          ctx.arc(bx, by, 1.6 + lit * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // sort nodes by z and draw
      ps.sort((u, v) => v.p.z - u.p.z);
      for (const { n, p } of ps) {
        const lit = fired(n.li);
        const r = (3 + lit * 5) * (p.k / 120);
        // glow
        if (lit > 0.05) {
          const gg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 6);
          gg.addColorStop(0, `rgba(180,200,255,${lit * 0.45})`);
          gg.addColorStop(1, "rgba(180,200,255,0)");
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 6, 0, Math.PI * 2);
          ctx.fill();
        }
        // core
        const grad = ctx.createRadialGradient(
          p.x - r * 0.3,
          p.y - r * 0.3,
          0,
          p.x,
          p.y,
          r
        );
        grad.addColorStop(0, `rgba(255,255,255,${0.8 + lit * 0.2})`);
        grad.addColorStop(
          1,
          `rgba(${130 + lit * 80},${150 + lit * 70},${200 + lit * 40},${0.4 + lit * 0.6})`
        );
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} id="v2-scene" />;
}
