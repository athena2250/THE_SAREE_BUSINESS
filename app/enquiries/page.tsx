import EnquiryForm from "./EnquiryForm";
export const metadata = { title: "Enquiries" };
export default async function Enquiries({ searchParams }: { searchParams: Promise<{ collection?: string }> }) {
  const { collection } = await searchParams;
  return <main id="main" className="enquiry-page wrap"><div className="enquiry-intro">
    <p className="eyebrow"><span />The studio</p><h1>Enquiries</h1>
    <p className="lede">Which collection would you wear?</p><p>Leave your email and collection interest with THE SAREE BUSINESS. You’re welcome to tell us more about your occasion.</p>
  </div><EnquiryForm initial={collection === "evening" || collection === "bridal" ? collection : ""} /></main>;
}
