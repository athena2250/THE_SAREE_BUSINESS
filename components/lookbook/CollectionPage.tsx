import type { CSSProperties } from "react";
import { collections, type Collection } from "@/content/lookbook";
import { Caption, Photo } from "./Photo";
import StudyDirectory from "./StudyDirectory";
import WeaveOpening from "./WeaveOpening";
import "./collection.css";

export default function CollectionPage({ id }: { id: Collection }) {
  const c = collections[id];
  return <main id="main" className={`collection-page ${id}`}>
    <WeaveOpening id={id} />
    <section id="studies" aria-label={`${c.name} design studies`}>
      <StudyDirectory id={id} />
      {c.studies.map(s => <article key={s.id} id={s.id} className={`collection-chapter chapter-${s.id}`} aria-labelledby={`title-${s.id}`}>
        <div className="chapter-layout wrap">
          <figure className="chapter-portrait"><Photo id={s.portrait} sizes="(max-width: 720px) 90vw, 40vw" />
            <figcaption><span>The full drape</span><Caption id={s.portrait} /></figcaption>
          </figure>
          <div className="chapter-copy">
            <p className="eyebrow"><span />{s.type} study</p>
            <h2 id={`title-${s.id}`}>{s.title}</h2><p className="chapter-description">{s.copy}</p>
            <ul aria-label="Colour palette" className="yarn-palette">{s.colours.map((colour, i) => <li key={colour}><i aria-hidden="true" style={{ "--yarn": s.swatches[i] } as CSSProperties} />{colour}</li>)}</ul>
            {"detail" in s && <figure className="chapter-detail"><Photo id={s.detail} sizes="(max-width: 720px) 48vw, 20vw" />
              <figcaption><span>Mid-step</span><Caption id={s.detail} /></figcaption></figure>}
          </div>
        </div>
      </article>)}
    </section>
    <section className="collection-end wrap"><p className="eyebrow"><span />In development</p><h2>{id === "evening" ? "Follow the Evening collection." : "Tell us about your ceremony."}</h2>
      <a className="button garnet" href={`/enquiries?collection=${id}`}>{c.action}</a>
    </section>
  </main>;
}
