"use client";
import { usePathname } from "next/navigation";
import { collections } from "@/content/lookbook";

export function EnquiryLink({ className }: { className?: string }) {
  const path = usePathname()?.replace(/\/$/, "");
  const current = Object.entries(collections).find(([, collection]) => collection.url === path);
  return <a className={className} href={current ? `/enquiries?collection=${current[0]}` : "/enquiries"}>Enquiries</a>;
}
