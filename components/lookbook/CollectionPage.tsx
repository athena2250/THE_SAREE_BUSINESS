import { collections, type Collection } from "@/content/lookbook";
import CollectionSequence from "./CollectionSequence";
import "./collection.css";

export default function CollectionPage({ id }: { id: Collection }) {
  const collection = collections[id];
  return <main id="main" className={`collection-page ${id}`}>
    <CollectionSequence id={id} />
    <section className="collection-end wrap" id="enquire">
      <p className="eyebrow"><span />In development</p>
      <h2>{id === "evening" ? "Follow the Evening collection." : "Tell us about your ceremony."}</h2>
      <a className="button garnet" href={`/enquiries?collection=${id}`}>{collection.action}</a>
    </section>
  </main>;
}
