import { collections, type Collection } from "@/content/lookbook";
import { Caption, Photo } from "./Photo";

export default function CollectionPage({ id }: { id: Collection }) {
  const c = collections[id];
  return <main id="main" className={`collection-page ${id}`}>
    <div className="wrap">
      <div className="collection-lead">
        <div className="collection-copy"><a className="crumb" href="/#collections">All collections</a>
          <p className="eyebrow"><span />Collection study</p>
          <h1>{c.name}</h1><p className="lede">{c.introduction}</p><a className="text-link" href="#detail">Look closer</a>
        </div>
        <figure className="full-portrait"><Photo id={c.first} priority sizes="(max-width: 720px) 92vw, 42vw" /><figcaption><span>The full drape</span><Caption id={c.first} /></figcaption></figure>
      </div>
    </div>
    <section id="detail" className="collection-detail"><div className="wrap detail-inner">
      <figure><Photo id={c.second} sizes="(max-width: 720px) 92vw, 51vw" /><figcaption><Caption id={c.second} /></figcaption></figure>
      <div><h2>{c.detailTitle}</h2><p>{c.detailCopy}</p></div>
    </div></section>
    <section className="collection-end wrap"><p className="eyebrow"><span />In development</p><h2>{id === "evening" ? "Follow the Evening collection." : "Tell us about your ceremony."}</h2>
      <a className="button garnet" href={`/enquiries?collection=${id}`}>{c.action}</a>
    </section>
  </main>;
}
