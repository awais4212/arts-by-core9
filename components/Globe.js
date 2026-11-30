"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { GLOBE_BASE, GLOBE_HOT } from "@/lib/world-dots";
import { LOCATIONS } from "@/lib/locations";
import { GEO } from "@/lib/location-geo";

const RAD = Math.PI / 180;

// Same pin list as the flat map (components/WorldMap.js):
//  - one pin per location that has its own coordinates (US cities, Norway, ...)
//  - one pin per city listed in a location's `cities` (Australia, New Zealand)
//  - any extra "<country-slug>:<name-slug>" GEO key that has a `name` (England, Scotland, ...)
// `href` is where a click goes; `city` pins are drawn a little smaller.
const PINS = LOCATIONS.flatMap((l) => {
  const out = [];
  if (GEO[l.slug]) {
    out.push({ key: l.slug, href: `/locations/${l.slug}`, name: l.name, lon: GEO[l.slug].lon, lat: GEO[l.slug].lat });
  }
  for (const city of l.cities || []) {
    const key = `${l.slug}:${city.toLowerCase().replace(/\s+/g, "-")}`;
    if (GEO[key]) {
      out.push({ key, href: `/locations/${l.slug}`, name: city, lon: GEO[key].lon, lat: GEO[key].lat, city: true });
    }
  }
  return out;
});
{
  const used = new Set(PINS.map((p) => p.key));
  for (const [key, g] of Object.entries(GEO)) {
    if (!key.includes(":") || used.has(key) || !g.name) continue;
    const loc = LOCATIONS.find((l) => l.slug === key.split(":")[0]);
    if (loc) PINS.push({ key, href: `/locations/${loc.slug}`, name: g.name, lon: g.lon, lat: g.lat, city: true });
  }
}

// Highlight Australia and New Zealand in red, like the flat map does
// (their dots are picked out of the base globe dots by lon/lat box).
function dotsInBox(lon0, lon1, lat0, lat1) {
  const out = [];
  for (let i = 0; i < GLOBE_BASE.length; i += 2) {
    const lon = GLOBE_BASE[i];
    const lat = GLOBE_BASE[i + 1];
    if (lon >= lon0 && lon <= lon1 && lat >= lat0 && lat <= lat1) out.push(lon, lat);
  }
  return out;
}
const HOT = [
  ...GLOBE_HOT,
  ...dotsInBox(112, 154, -44, -11.5), // Australia
  ...dotsInBox(166, 179, -47, -34), // New Zealand
];

export default function Globe({ className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const s = { rot: -70, tilt: 18, vel: 0, drag: false, lastX: 0, lastY: 0, moved: 0, hover: null, dpr: 1 };
    const pinPos = {};
    let raf;

    const resize = () => {
      s.dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = wrap.clientWidth;
      canvas.width = size * s.dpr;
      canvas.height = size * s.dpr;
    };

    const project = (lon, lat, cx, cy, R) => {
      const l = (lon - s.rot) * RAD;
      const p = lat * RAD;
      const t = s.tilt * RAD;
      const x = Math.cos(p) * Math.sin(l);
      const y = Math.sin(p);
      const z = Math.cos(p) * Math.cos(l);
      return {
        x: cx + x * R,
        y: cy - (y * Math.cos(t) - z * Math.sin(t)) * R,
        z: y * Math.sin(t) + z * Math.cos(t),
      };
    };

    const drawDots = (arr, rgb, cx, cy, R, size) => {
      for (let i = 0; i < arr.length; i += 2) {
        const p = project(arr[i], arr[i + 1], cx, cy, R);
        if (p.z <= 0) continue;
        const a = (0.12 + 0.6 * p.z).toFixed(2);
        ctx.fillStyle = `rgba(${rgb},${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, 6.2832);
        ctx.fill();
      }
    };

    const frame = (time) => {
      const W = canvas.width;
      const d = s.dpr;
      const cx = W / 2;
      const cy = W / 2;
      const R = W * 0.42;
      ctx.clearRect(0, 0, W, W);

      // red glow behind the globe
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.3);
      glow.addColorStop(0, "rgba(228,0,27,0.28)");
      glow.addColorStop(1, "rgba(228,0,27,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.3, 0, 6.2832);
      ctx.fill();

      // sphere body
      const body = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
      body.addColorStop(0, "#1c1c22");
      body.addColorStop(1, "#060608");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, 6.2832);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = d;
      ctx.stroke();

      // land dots
      const dot = Math.max(1.1 * d, R / 190);
      drawDots(GLOBE_BASE, "255,255,255", cx, cy, R, dot);
      drawDots(HOT, "228,0,27", cx, cy, R, dot * 1.15);

      // pins (city pins are a bit smaller so crowded areas stay readable)
      Object.keys(pinPos).forEach((k) => delete pinPos[k]);
      PINS.forEach((pin, i) => {
        const p = project(pin.lon, pin.lat, cx, cy, R);
        if (p.z <= 0.08) return;
        pinPos[pin.key] = { x: p.x / d, y: p.y / d };
        const active = s.hover === pin.key;
        const k = pin.city ? 0.75 : 1;

        const pulse = ((time / 1400) + i * 0.13) % 1;
        ctx.strokeStyle = `rgba(228,0,27,${(1 - pulse) * 0.7})`;
        ctx.lineWidth = 1.5 * d;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (5 + 14 * pulse) * k * d, 0, 6.2832);
        ctx.stroke();

        ctx.fillStyle = "#E4001B";
        ctx.beginPath();
        ctx.arc(p.x, p.y, (active ? 7 : 4.5 * k) * d, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, (active ? 2.8 : 1.7 * k) * d, 0, 6.2832);
        ctx.fill();
      });

      // hover label
      if (s.hover && pinPos[s.hover]) {
        const pin = PINS.find((p) => p.key === s.hover);
        const pos = pinPos[s.hover];
        ctx.font = `600 ${12 * d}px system-ui, sans-serif`;
        const w = ctx.measureText(pin.name).width + 20 * d;
        const h = 26 * d;
        const x = pos.x * d - w / 2;
        const y = pos.y * d - 16 * d - h;
        ctx.fillStyle = "rgba(16,16,18,0.95)";
        ctx.strokeStyle = "#E4001B";
        ctx.lineWidth = d;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, w, h, 8 * d);
        else ctx.rect(x, y, w, h);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.textBaseline = "middle";
        ctx.fillText(pin.name, x + 10 * d, y + h / 2 + d * 0.5);
      }

      // motion
      if (!s.drag) {
        s.rot += s.vel;
        s.vel *= 0.94;
        if (!reduce && !s.hover && Math.abs(s.vel) < 0.02) s.rot += 0.12;
      }
      raf = requestAnimationFrame(frame);
    };

    const hit = (x, y) => {
      let found = null;
      let best = 15;
      for (const [key, p] of Object.entries(pinPos)) {
        const dist = Math.hypot(p.x - x, p.y - y);
        if (dist < best) {
          best = dist;
          found = key;
        }
      }
      return found;
    };

    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onDown = (e) => {
      s.drag = true;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.moved = 0;
      s.vel = 0;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e) => {
      if (s.drag) {
        const dx = e.clientX - s.lastX;
        const dy = e.clientY - s.lastY;
        s.lastX = e.clientX;
        s.lastY = e.clientY;
        s.moved += Math.abs(dx) + Math.abs(dy);
        s.rot -= dx * 0.3;
        s.vel = -dx * 0.12;
        s.tilt = Math.max(-25, Math.min(55, s.tilt + dy * 0.2));
      } else {
        const { x, y } = local(e);
        s.hover = hit(x, y);
        canvas.style.cursor = s.hover ? "pointer" : "grab";
      }
    };
    const onUp = (e) => {
      const wasClick = s.moved < 6;
      s.drag = false;
      const { x, y } = local(e);
      const key = hit(x, y);
      const pin = key && PINS.find((p) => p.key === key);
      if (wasClick && pin) router.push(pin.href);
      canvas.style.cursor = key ? "pointer" : "grab";
    };
    const onLeave = () => {
      if (!s.drag) s.hover = null;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [router]);

  return (
    <div ref={wrapRef} className={`relative aspect-square w-full ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive globe of Arts by Core9 locations. Drag to rotate and click a pin to open a location."
        className="h-full w-full cursor-grab"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}