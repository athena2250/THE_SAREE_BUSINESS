"use client";
import { useEffect, useRef, useState } from "react";
import { EnquiryLink } from "./EnquiryLink";
import { Brand } from "./Brand";
import { collections } from "@/content/lookbook";

export default function Header() {
  const [open, setOpen] = useState<"collections" | "menu" | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(null); };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") { (open === "menu" ? mobile : toggle).current?.focus(); setOpen(null); }
    };
    const resize = () => setOpen(null);
    const breakpoint = window.matchMedia("(max-width: 720px)");
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    breakpoint.addEventListener("change", resize);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); breakpoint.removeEventListener("change", resize); };
  }, [open]);
  const links = Object.entries(collections).map(([key, c]) => <a href={c.url} key={key}>{c.name}</a>);
  return <header className="header" ref={header} onBlur={e => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
  }}>
    <div className="header-inner"><Brand />
      <nav className="desktop-nav" aria-label="Main">
        <div className="collection-nav">
          <button type="button" ref={toggle} aria-controls="collection-menu" aria-expanded={open === "collections"} onClick={() => setOpen(open === "collections" ? null : "collections")}>Collections <i className="chevron" /></button>
          <div id="collection-menu" className="dropdown" hidden={open !== "collections"}>{links}</div>
        </div>
        <a href="/studio">Studio</a>
        <EnquiryLink className="enquiry-link" />
      </nav>
      <button type="button" className="mobile-toggle" ref={mobile} aria-expanded={open === "menu"} aria-controls="mobile-menu" onClick={() => setOpen(open === "menu" ? null : "menu")}>
        {open === "menu" ? "Close" : "Menu"}<span className="menu-strokes" aria-hidden="true" />
      </button>
    </div>
    <nav id="mobile-menu" className="mobile-menu" hidden={open !== "menu"} aria-label="Main">{links}<a href="/studio">Studio</a><EnquiryLink /></nav>
  </header>;
}
