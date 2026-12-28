import { useEffect, useRef, useState } from "react";
import { Bot, Brain, Lock, Network, Shield, Terminal } from "lucide-react";
import "./decor.css";

const files = import.meta.glob(
  "/node_modules/devicon/icons/{python,linux,php,laravel,django,nodejs,javascript,html5,css3,bootstrap,git,mysql,bash,react,github,ubuntu}/*-original.svg",
  { query: "?raw", import: "default", eager: true, exhaustive: true },
) as Record<string, string>;
const icons = Object.entries(files).map(([path, svg]) => ({
  name: path.split("/").at(-2)!,
  src: `data:image/svg+xml,${encodeURIComponent(svg)}`,
}));

export function Floating() {
  return (
    <div className="floaters" aria-hidden="true">
      {[Shield, Lock, Brain, Terminal, Network, Bot].map((Icon, i) => (
        <span key={i} style={{ animationDelay: `${-i * 1.3}s` }}><Icon /></span>
      ))}
    </div>
  );
}

const groups: Record<string, string[]> = {
  All: [],
  "Security & Systems": ["linux", "ubuntu", "bash", "git", "github"],
  "AI & Python": ["python"],
  Web: ["php", "laravel", "django", "nodejs", "javascript", "html5", "css3", "bootstrap", "mysql", "react"],
};

export function IconSphere() {
  const [group, setGroup] = useState("All");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const items = [...el.querySelectorAll<HTMLElement>("figure")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0, tilt = -0.25, speed = 0.004, last: [number, number] | null = null, frame = 0;
    const draw = () => {
      if (!last) angle += calm ? 0 : speed;
      speed += (0.004 - speed) * 0.02;
      const radius = Math.min(el.clientWidth * 0.38, 210);
      items.forEach((item, i) => {
        const y = 1 - (2 * (i + 0.5)) / items.length, r = Math.sqrt(1 - y * y), a = i * 2.39996 + angle;
        const x = Math.cos(a) * r, z0 = Math.sin(a) * r;
        const y2 = y * Math.cos(tilt) - z0 * Math.sin(tilt), z = y * Math.sin(tilt) + z0 * Math.cos(tilt);
        item.style.transform = `translate(-50%,-50%) translate(${x * radius}px,${y2 * radius}px) scale(${0.75 + (z + 1) * 0.22})`;
        item.style.opacity = String(0.35 + (z + 1) * 0.33);
        item.style.zIndex = String(Math.round(z * 100) + 100);
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    const down = (e: PointerEvent) => { last = [e.clientX, e.clientY]; };
    const move = (e: PointerEvent) => {
      if (!last) return;
      speed = (e.clientX - last[0]) * 0.006;
      angle += speed;
      tilt = Math.max(-1, Math.min(1, tilt - (e.clientY - last[1]) * 0.004));
      last = [e.clientX, e.clientY];
    };
    const up = () => { last = null; };
    el.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, []);
  return (
    <>
    <h2 className="toolbox-title">My <span>Toolbox</span></h2>
    <div className="filters" dir="ltr">
      {Object.keys(groups).map((g) => (
        <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
      ))}
    </div>
    <div className="sphere" ref={box} dir="ltr">
      <div className="halo" /><div className="halo two" />
      <div className="core"><Shield size={54} /></div>
      {icons.map((icon) => (
        <figure key={icon.name} className={group === "All" ? "" : groups[group].includes(icon.name) ? "on" : "off"}>
          <img src={icon.src} alt={icon.name} draggable={false} />
          <figcaption>{icon.name}</figcaption>
        </figure>
      ))}
    </div>
    </>
  );
}

export function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    const scroll = () =>
      root.style.setProperty("--progress", String(scrollY / Math.max(1, root.scrollHeight - innerHeight)));
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
    </>
  );
}
