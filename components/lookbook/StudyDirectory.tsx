"use client";

import { useEffect, useState } from "react";
import { collections, type Collection } from "@/content/lookbook";

export default function StudyDirectory({ id }: { id: Collection }) {
  const collection = collections[id];
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const current = entries.find(entry => entry.isIntersecting);
      if (current) setActive(current.target.id);
    }, { rootMargin: "-22% 0px -75% 0px" });
    for (const study of collection.studies) {
      const chapter = document.getElementById(study.id);
      if (chapter) observer.observe(chapter);
    }
    return () => observer.disconnect();
  }, [collection]);

  return <nav className="study-directory" aria-label={`${collection.name} study index`}><div className="wrap">
    <span className="directory-name">{collection.name} lookbook</span>
    <div className="study-links">{collection.studies.map(s => <a key={s.id} href={`#${s.id}`}
      aria-current={active === s.id ? "location" : undefined}>{s.type}</a>)}</div>
  </div></nav>;
}
