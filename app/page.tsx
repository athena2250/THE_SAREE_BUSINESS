import { Caption, Photo } from "@/components/lookbook/Photo";
import { collections } from "@/content/lookbook";

export default function Home() {
  return <main id="main">
    <section className="hero" aria-labelledby="hero-title">
      <Photo id="hero" priority />
      <div className="hero-inner">
        <p className="eyebrow light"><span />Pre-launch lookbook</p>
        <h1 id="hero-title">The first <em>drape.</em></h1>
        <p className="hero-intro">Evening and Telugu Bridal sarees, taking shape in Bengaluru.</p>
        <a className="button ivory" href="#collections">Explore the collections</a>
      </div>
      <div className="hero-credit"><Caption id="hero" /></div>
    </section>
    <section id="collections" className="collections wrap" aria-labelledby="collections-title">
      <div className="heading-rule"><h2 id="collections-title">The collections</h2><span /></div>
      <div className="door-grid">{Object.entries(collections).map(([key, c]) =>
        <a className={`door door-${key}`} key={key} href={c.url} aria-label={`Explore ${c.name}`}>
          <div className="door-image"><Photo id={c.photo} eager sizes="(max-width: 640px) 92vw, 44vw" /><div className="door-credit"><Caption id={c.photo} /></div></div>
          <div className="door-desc"><div><h3>{c.name}</h3><p>{c.cardCopy}</p></div><span aria-hidden="true" className="door-sign">View collection</span></div>
        </a>)}</div>
    </section>
    <section className="study" aria-labelledby="study-title">
      <div className="wrap study-wrap">
        <div className="study-intro"><p className="eyebrow"><span />The Evening study</p><h2 id="study-title">Inside the <em>pleat.</em></h2><p>One saree, seen at rest, in motion and up close.</p></div>
        <figure className="study-standing"><Photo id="standing" sizes="(max-width: 720px) 88vw, 35vw" /><figcaption><span>The silhouette</span><Caption id="standing" /></figcaption></figure>
        <figure className="study-step"><Photo id="step" sizes="(max-width: 720px) 94vw, 48vw" /><figcaption><span>The opening pleats</span><Caption id="step" /></figcaption></figure>
        <figure className="study-weave"><Photo id="weave" sizes="(max-width: 720px) 92vw, 67vw" /><figcaption><span>The weave</span><Caption id="weave" /></figcaption></figure>
        <a className="text-link" href={collections.evening.url}>Explore Evening</a>
      </div>
    </section>
  </main>;
}
