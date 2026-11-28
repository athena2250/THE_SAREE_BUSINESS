import type { Metadata } from "next";
import { EnquiryLink } from "@/components/lookbook/EnquiryLink";
import Header from "@/components/lookbook/Header";
import { Brand } from "@/components/lookbook/Brand";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://the-saree-business.peppycharm12.chatgpt.site"),
  title: { default: "THE SAREE BUSINESS — The first lookbook", template: "%s | THE SAREE BUSINESS" },
  description: "Discover the first Evening and Telugu Bridal saree studies from THE SAREE BUSINESS, an independent label in development in Bengaluru.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a href="#main" className="skip">Skip to content</a><Header />
    {children}
    <footer><div className="footer-inner"><Brand /><nav aria-label="Footer"><a href="/collections/evening">Evening</a><a href="/collections/telugu-bridal">Telugu Bridal</a><a href="/studio">Studio</a><EnquiryLink /></nav></div>
      <div className="footer-base"><span>Independent saree label</span><span>Bengaluru, India</span></div>
    </footer>
  </body></html>;
}
