import { Caption, Photo } from "@/components/lookbook/Photo";
export const metadata = { title: "Studio" };
export default function Studio() {
  return <main id="main" className="studio wrap"><div className="studio-copy">
    <p className="eyebrow"><span />Bengaluru, India</p><h1>The studio</h1>
    <p className="lede">THE SAREE BUSINESS is an independent, design-led saree label taking shape in Bengaluru.</p>
    <p>Our first sketches begin with two occasions. For an evening reception, we’re studying how colour opens inside a pleat. For a Telugu wedding, we’re looking at the border a bride holds in her hand.</p>
    <p>We’re developing the first designs and exploring weaving partnerships in Mangalagiri. This lookbook brings together original concept images of the sarees we imagine.</p>
    <a className="text-link" href="/enquiries">Write to the studio</a></div>
    <figure><Photo id="weave" priority sizes="(max-width: 720px) 92vw, 45vw" /><figcaption><span>An Evening textile study</span><Caption id="weave" /></figcaption></figure>
  </main>;
}
