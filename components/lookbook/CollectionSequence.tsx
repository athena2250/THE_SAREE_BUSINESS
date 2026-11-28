"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { collections, type Collection } from "@/content/lookbook";
import { Caption, Photo } from "./Photo";

const angles = ["Front", "Side", "Back", "Detail"] as const;
const leadFrames = 2; // Collection poster, then the loom.
const clamp = (value: number) => Math.max(0, Math.min(1, value));
function ease(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}
function viewAnchor(study: string, view: number) {
  return view === 0 ? study : `${study}-${angles[view].toLowerCase()}`;
}

export default function CollectionSequence({ id }: { id: Collection }) {
  const collection = collections[id];
  const anchors = ["overview", "loom", ...collection.studies.flatMap(s => s.views.map((_, i) => viewAnchor(s.id, i)))];
  const count = anchors.length;
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [stills, setStills] = useState(false);
  const [active, setActive] = useState(0);
  const scroll = canAnimate && !stills;
  const activeLook = active < leadFrames ? -1 : Math.floor((active - leadFrames) / angles.length);
  const activeAngle = (active - leadFrames) % angles.length;
  const resumeAt = useRef<string | null>(null);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 460px)");
    const configure = () => setCanAnimate(media.matches);
    configure();
    media.addEventListener("change", configure);
    return () => media.removeEventListener("change", configure);
  }, []);

  useLayoutEffect(() => {
    const requested = resumeAt.current || window.location.hash.slice(1);
    resumeAt.current = null;
    if (requested && requested !== "studies") {
      document.getElementById(requested)?.scrollIntoView({ behavior: "instant" });
    }
    if (!scroll || !track.current || !stage.current || !bar.current) return;
    const rail = track.current;
    const screen = stage.current;
    const nav = bar.current;
    const layers = Array.from(screen.querySelectorAll<HTMLElement>("[data-frame]"));
    const markers = Array.from(rail.querySelectorAll<HTMLElement>(".sequence-marker"));
    let raf = 0;
    let nearby = true;
    let displayed = -1;
    let previousBase = -1;
    let lastPosition = NaN;

    function paint() {
      raf = 0;
      if (!nearby) return;
      // Read real marker spacing so native anchor links and the camera use the same coordinates.
      const stride = markers[1].offsetTop - markers[0].offsetTop;
      const top = rail.getBoundingClientRect().top - nav.offsetHeight;
      const position = Math.min(count - 1, Math.max(0, -top / Math.max(1, stride)));
      screen.style.setProperty("--entry-inset", Math.max(0, Math.min(top, nav.offsetHeight * 2)) + "px");
      if (position === lastPosition) return;
      lastPosition = position;
      const base = Math.floor(position);
      const t = position - base;
      const blend = ease((t - .20) / .74);
      const next = Math.min(base + 1, count - 1);
      const current = blend < .5 ? base : next;

      if (base !== previousBase) {
        // Keep neighbours ready for rapid scroll and only composite the current pair.
        layers.forEach((layer, i) => {
          layer.dataset.near = String(i >= base - 1 && i <= base + 2);
          layer.style.opacity = "0";
        });
        previousBase = base;
      }
      const crossLook = next >= leadFrames && (next - leadFrames) % angles.length === 0;
      const pull = base === 0 || crossLook;
      const outgoingScale = pull ? 1 - .31 * ease(t) : 1 + .46 * ease(t);
      const incomingScale = crossLook ? 1.50 - .50 * blend : .78 + .22 * blend;
      const direction = (base % 2 ? 1 : -1);
      const outgoing = layers[base];
      if (base === 1) outgoing.style.setProperty("--woven", String(ease(t / .65)));
      if (next === 1 && base !== 1) layers[next].style.setProperty("--woven", "0");
      outgoing.style.opacity = String(1 - ease((blend - .16) / .84));
      outgoing.style.setProperty("--lens", String(outgoingScale));
      outgoing.style.setProperty("--pan", `${direction * 3.8 * blend}%`);
      outgoing.style.zIndex = "1";
      if (next !== base) {
        const incoming = layers[next];
        incoming.style.opacity = String(ease(blend / .82));
        incoming.style.setProperty("--lens", String(incomingScale));
        incoming.style.setProperty("--pan", `${-direction * 3.8 * (1 - blend)}%`);
        incoming.style.zIndex = "2";
      }
      screen.style.setProperty("--position", String(position / (count - 1)));
      if (current !== displayed) {
        displayed = current;
        setActive(current);
      }
    }
    function schedule() {
      if (!raf && nearby) raf = requestAnimationFrame(paint);
    }
    paint();
    const intersection = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) schedule();
    }, { rootMargin: "100% 0px" });
    intersection.observe(rail);
    const resize = new ResizeObserver(() => { lastPosition = NaN; schedule(); });
    resize.observe(screen);
    resize.observe(nav);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pageshow", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pageshow", schedule);
      resize.disconnect();
      intersection.disconnect();
      for (const layer of layers) {
        delete layer.dataset.near;
        layer.removeAttribute("style");
      }
      screen.removeAttribute("style");
    };
  }, [count, scroll]);

  useEffect(() => {
    if (scroll || !track.current) return;
    const visible = new Set<number>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const frame = Number((entry.target as HTMLElement).dataset.frame);
        if (entry.isIntersecting) visible.add(frame);
        else visible.delete(frame);
      }
      if (visible.size) {
        // Several angles can share one row in still view; keep the selected one.
        setActive(previous => visible.has(previous) ? previous : Math.min(...visible));
      }
    }, { rootMargin: "-18% 0px -68% 0px" });
    track.current.querySelectorAll("[data-frame]").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [scroll]);

  useLayoutEffect(() => {
    const screen = stage.current;
    const copy = screen?.querySelector<HTMLElement>(".look-copy:not([hidden])");
    if (!scroll || !screen || !copy || activeLook < 0) return;
    const fitCaption = () => screen.style.setProperty("--copy-space", (copy.offsetHeight + 24) + "px");
    fitCaption();
    const observer = new ResizeObserver(fitCaption);
    observer.observe(copy);
    return () => observer.disconnect();
  }, [scroll, activeLook]);

  return <section className="collection-sequence" id="studies" data-mode={scroll ? "scroll" : "stills"}
    style={{ "--intervals": count - 1 } as CSSProperties}>
    <nav ref={bar} className="sequence-nav" aria-label={`${collection.name} study index`}>
      <div className="sequence-nav-inner">
        <a className="sequence-home" href="#overview">{collection.name}</a>
        <div className="sequence-links">{collection.studies.map((s, i) =>
          <a key={s.id} href={`#${s.id}`} aria-current={activeLook === i ? "location" : undefined}>{s.type}</a>)}</div>
        {canAnimate && <button type="button" aria-pressed={stills} className="motion-toggle" onClick={() => {
          resumeAt.current = anchors[active];
          setStills(value => !value);
        }}>{stills ? "Scroll view" : "Still view"}</button>}
      </div>
    </nav>
    <div ref={track} className="sequence-track">
      {scroll && <div className="sequence-markers" aria-hidden="true">{anchors.map((anchor,i) =>
        <span key={anchor} className="sequence-marker" id={anchor} style={{ "--at": i } as CSSProperties} />)}</div>}
      <div ref={stage} className="sequence-screen">
        <header className="campaign-poster" data-frame="0" inert={scroll && active !== 0} id={scroll ? undefined : "overview"}>
          <Photo id={collection.room} className="poster-room" eager />
          <h1 aria-label={collection.name} className="poster-heading">
            {id === "bridal" && <span className="poster-kicker">Telugu</span>}
            <span className="poster-type">{id === "evening" ? "Evening" : "Bridal"}</span>
          </h1>
          <Photo id={collection.poster} className="poster-figure" priority sizes="(max-width: 720px) 94vw, 52vw" />
          <div className="poster-foot"><a href="#original" tabIndex={scroll && active !== 0 ? -1 : undefined}>Explore the looks</a><Caption id={collection.poster} /></div>
        </header>

        <figure className="loom-interlude" data-frame="1" id={scroll ? undefined : "loom"}>
          <div className="loom-image"><Photo id={collection.loom} />
            {scroll && <div className="loom-cloth" aria-hidden="true"><Photo id={collection.textile} /></div>}
          </div>
          <figcaption><span className="eyebrow">On the loom</span><p>{collection.introduction}</p><Caption id={collection.loom} /></figcaption>
        </figure>

        {collection.studies.map((s, studyIndex) => <article className="look-scene" key={s.id}
          aria-labelledby={`name-${s.id}`} id={scroll ? undefined : s.id}>
          <div className="look-copy" hidden={scroll && activeLook !== studyIndex}>
            <p className="look-kind">{s.type} study</p><h2 id={`name-${s.id}`}>{s.title}</h2>
            <p className="look-description">{s.copy}</p>
            <ul aria-label="Colour palette" className="yarn-palette">{s.colours.map((colour,i) => <li key={colour}><i style={{ backgroundColor: s.swatches[i] }} />{colour}</li>)}</ul>
            <nav aria-label={`${s.type} angles`} className="angle-nav">{angles.map((label,i) => <a key={label}
              href={`#${viewAnchor(s.id, i)}`} aria-current={activeLook === studyIndex && activeAngle === i ? "location" : undefined}>{label}</a>)}</nav>
          </div>
          <div className="look-views">{s.views.map((photo,i) => <figure key={photo} className={`camera-view view-${i}`}
            id={scroll || !i ? undefined : viewAnchor(s.id,i)} data-frame={leadFrames + studyIndex * angles.length + i}
            aria-hidden={scroll && (activeLook !== studyIndex || activeAngle !== i) ? true : undefined}>
            <div className="photo-window"><Photo id={photo} sizes="(max-width: 720px) 96vw, 49vw" /></div>
            <figcaption><span>{angles[i]}</span><Caption id={photo} /></figcaption>
          </figure>)}</div>
        </article>)}
        {scroll && <div className="scroll-meter" aria-hidden="true"><span /></div>}
      </div>
    </div>
  </section>;
}
