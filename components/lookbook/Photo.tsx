import { photos, type PhotoKey } from "@/content/lookbook";

export function Photo({ id, className = "", sizes = "100vw", priority = false, eager = false }: {
  id: PhotoKey; className?: string; sizes?: string; priority?: boolean; eager?: boolean;
}) {
  const p = photos[id];
  return <picture className={`photo ${className}`}>
    {id === "hero" && <source media="(max-width: 640px)" srcSet="/photos/hero-small.webp" />}
    <img src={`/photos/${p.stem}-large.webp`}
      srcSet={id === "hero" ? undefined : `/photos/${p.stem}-small.webp ${p.smallWidth}w, /photos/${p.stem}-large.webp ${p.width}w`}
      sizes={sizes} width={p.width} height={p.height} alt={p.alt}
      loading={priority || eager ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
  </picture>;
}
export function Caption({ id }: { id: PhotoKey }) {
  return <span className="caption">{photos[id].caption}</span>;
}
