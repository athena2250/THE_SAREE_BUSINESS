"use client";
import { FormEvent, useRef, useState } from "react";
import { collections, type Collection } from "@/content/lookbook";

export default function EnquiryForm({ initial }: { initial: Collection | "" }) {
  const [collection, choose] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const request = useRef({ data: "", id: "" });
  const feedback = useRef<HTMLHeadingElement>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const values = new FormData(e.currentTarget);
    const payload = Object.fromEntries(values.entries());
    const data = JSON.stringify({ ...payload, updates: values.has("updates") });
    setError(""); setBusy(true);
    try {
      if (data !== request.current.data) request.current = { data, id: crypto.randomUUID() };
      const res = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...JSON.parse(data), id: request.current.id }),
      });
      const result = await res.json() as { saved?: boolean; error?: string };
      if (!res.ok || result.saved !== true) throw new Error(result.error || "We couldn’t confirm your enquiry. Please try again.");
      setSaved(true);
      requestAnimationFrame(() => feedback.current?.focus());
    } catch (err) {
      setError(err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError) ? err.message : "We couldn’t reach the studio. Your details are still here. Please try again.");
    } finally { setBusy(false); }
  }
  if (saved) return <section className="success">
    <p className="eyebrow"><span />Enquiry received</p><h2 ref={feedback} tabIndex={-1}>Thank you.</h2>
    <p>We’ve saved your interest in {collection && collections[collection].name}.</p>
    <a href="/#collections" className="text-link">Return to the collections</a>
  </section>;
  return <form className="enquiry-form" onSubmit={submit}>
    <fieldset disabled={busy} className="form-fields"><legend className="sr-only">Your enquiry</legend>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <fieldset className="collection-options"><legend>Collection interest</legend><div>
        {Object.entries(collections).map(([key, c]) => <label key={key}><input name="collection" type="radio" value={key} checked={collection === key} onChange={() => choose(key as Collection)} required />{c.name}</label>)}
      </div></fieldset>
      <label>Name <small>(optional)</small><input name="name" autoComplete="name" maxLength={120} /></label>
      <div className="form-row">
        <label>Occasion date <small>(optional)</small><input name="occasionDate" type="date" max="9999-12-31" /></label>
        <label>Budget in INR <small>(optional)</small><input name="budget" inputMode="numeric" pattern="[0-9]+" title="Enter whole rupees" maxLength={15} /></label>
      </div>
      <label>{collection === "bridal" ? "What would you love to find in your ceremony saree?" : "Personal note"} <small>(optional)</small>
        {collection === "bridal" && <span className="field-help"><span lang="te">మీ పెళ్లి చీర ఎలా ఉండాలని కోరుకుంటున్నారు?</span><br />You can write in English or Telugu.</span>}
        <textarea name="note" rows={4} maxLength={3000} /></label>
      <label className="consent"><input type="checkbox" name="updates" /> <span>Email me updates about my selected collection. <small>(optional)</small></span></label>
    </fieldset>
    {error && <p role="alert" className="error">{error}</p>}
    <button className="button garnet" type="submit" disabled={busy}>{busy ? "Saving…" : "Send enquiry"}</button>
    <p className="privacy">Your enquiry is saved privately with the studio.</p>
  </form>;
}
