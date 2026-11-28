"use client";

import { useEffect, useRef } from "react";
import { collections, type Collection } from "@/content/lookbook";
import { Caption, Photo } from "./Photo";

const courses = 48;
const rows = Array.from({ length: courses }, (_, i) => i);
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export default function WeaveOpening({ id }: { id: Collection }) {
  const c = collections[id];
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const mask = useRef<SVGClipPathElement>(null);
  const clipId = `woven-${id}`;

  useEffect(() => {
    const section = root.current;
    const panel = stage.current;
    const clip = mask.current;
    if (!section || !panel || !clip) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 500px)");
    const bands = Array.from(clip.children);
    let frame = 0;
    let visible = true;
    let last = -1;

    function paint() {
      frame = 0;
      if (!section || !panel || motion.matches || !visible) return;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - panel.offsetHeight);
      const progress = clamp(-rect.top / travel);
      if (progress === last) return;
      last = progress;
      // Several neighbouring weft passes are visible as the cloth advances.
      const front = clamp((progress - .035) / .92) * (courses + 4);
      bands.forEach((band, i) => {
        const reach = clamp((front - i) / 5);
        band.setAttribute("width", String(reach));
        if (i % 2) band.setAttribute("x", String(1 - reach));
      });
      panel.style.setProperty("--woven", String(progress));
      panel.style.setProperty("--pick", String(1 - Math.abs(front % 2 - 1)));
      panel.style.setProperty("--front", String(clamp((front - 2) / courses)));
      panel.dataset.phase = progress > .62 ? "cloth" : "loom";
      panel.dataset.weaving = String(progress > .06 && progress < .92);
    }
    function schedule() {
      if (!frame && visible && !motion.matches) frame = requestAnimationFrame(paint);
    }
    function configure() {
      if (!section) return;
      section.dataset.motion = motion.matches ? "still" : "weave";
      last = -1;
      schedule();
    }
    configure();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(section);
    const size = new ResizeObserver(schedule);
    size.observe(panel);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", configure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", configure);
    };
  }, [id]);

  return <section ref={root} className="weave-opening" aria-labelledby="collection-name">
    <div className="weave-panel" ref={stage}>
      <Photo id={c.loom} priority className="loom-shot" />
      <svg className="weave-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs><clipPath id={clipId} ref={mask} clipPathUnits="objectBoundingBox">
          {rows.map(i => <rect key={i} x={0} y={i / courses} width={0} height={1 / courses + .0006} />)}
        </clipPath></defs>
      </svg>
      <div className="cloth-shot" style={{ clipPath: `url(#${clipId})` }} aria-hidden="true">
        <Photo id={c.textile} eager />
      </div>
      <div className="crossing-threads" aria-hidden="true" />
      <div className="weave-shade" />
      <div className="weave-content">
        <a href="/#collections" className="back-to-collections">All collections</a>
        <div className="weave-intro">
          <h1 id="collection-name">{c.name}</h1>
          <p>{c.introduction}</p>
          <a className="browse-studies" href="#studies">Browse the three studies</a>
        </div>
        <div className="weave-legend">
          <span className="weave-instruction"><i aria-hidden="true" />Scroll to weave</span>
          <div className="weave-label"><span className="label-loom">On the loom</span><span className="label-cloth">{c.textileLabel}</span><Caption id={c.loom} /></div>
        </div>
      </div>
    </div>
    <figure className="static-textile wrap"><Photo id={c.textile} sizes="(max-width: 720px) 90vw, 55vw" /><figcaption><span>{c.textileLabel}</span><Caption id={c.textile} /></figcaption></figure>
  </section>;
}
